import {
  Button,
} from '@repo/ui';
import { formatINR } from '@repo/ui/formatters';
import { getStepBoqData, getStepBomData, getBoiState, getApprovedSiteExpenses } from '@/lib/project-stepper-queries';
import { getProjectHeader } from '@/lib/projects-queries';
import { getUserProfile } from '@/lib/auth';
import { BoqDownloadButton } from '@/components/procurement/boq-download-button';
import { Calculator, CheckCircle2, Package, ReceiptText } from 'lucide-react';
import { BOQ_STATUS_LABELS as STATUS_LABELS } from '@/lib/label-constants';
import {
  BoqSeedButton,
  BoqItemStatusSelect,
  BoqInlineEdit,
  BoqAddItemRow,
  BoqAddItemButton,
  BoqDeleteButton,
  BoqEditButton,
  BoqFinalSummary,
  BoqCompleteButton,
  SendToPurchaseButton,
  ApplyPriceBookButton,
} from '@/components/projects/forms/boq-variance-form';
import { getCategoryLabel, BOI_CATEGORIES } from '@/lib/boi-constants';
import { getItemSuggestions } from '@/lib/item-suggestions-queries';
import { listItemCategories, listItemUnits } from '@/lib/item-catalog-queries';
import { BoqCategoryFilterWrapper } from '@/components/projects/forms/boq-category-filter-wrapper';
import Link from 'next/link';

interface StepBoqProps {
  projectId: string;
}

const BOQ_STATUS_ORDER = ['yet_to_finalize', 'yet_to_place', 'order_placed', 'received', 'ready_to_dispatch', 'delivered'];

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  yet_to_finalize: { bg: '#F5F6F8', text: '#62666F', border: '#DFE2E8' },
  yet_to_place: { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
  order_placed: { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  received: { bg: '#F0FDF4', text: '#059669', border: '#A7F3D0' },
  ready_to_dispatch: { bg: '#FAF5FF', text: '#7C3AED', border: '#DDD6FE' },
  delivered: { bg: '#F0FDF4', text: '#16A34A', border: '#86EFAC' },
};


export async function StepBoq({ projectId }: StepBoqProps) {
  let boqData: Awaited<ReturnType<typeof getStepBoqData>>;
  let bomLines: any[] = [];
  let boiState: any = null;
  let approvedSiteExpenses = 0;
  let suggestions: Awaited<ReturnType<typeof getItemSuggestions>> = [];

  let itemCategories: Awaited<ReturnType<typeof listItemCategories>> = [];
  let itemUnits: Awaited<ReturnType<typeof listItemUnits>> = [];
  let projectHeader: Awaited<ReturnType<typeof getProjectHeader>> = null;
  let viewerProfile: Awaited<ReturnType<typeof getUserProfile>> = null;

  try {
    [boqData, bomLines, boiState, approvedSiteExpenses, suggestions, itemCategories, itemUnits, projectHeader, viewerProfile] = await Promise.all([
      getStepBoqData(projectId),
      getStepBomData(projectId),
      getBoiState(projectId),
      getApprovedSiteExpenses(projectId),
      getItemSuggestions(),
      listItemCategories(),
      listItemUnits(),
      getProjectHeader(projectId),
      getUserProfile(),
    ]);
  } catch (error) {
    console.error('[StepBoq] Failed to load data:', error);
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Calculator className="w-12 h-12 text-red-400 opacity-50 mb-3" />
        <h3 className="text-lg font-bold font-heading text-n-950 mb-1">Failed to Load</h3>
        <p className="text-[13px] text-n-500">Could not load BOQ data. Please refresh the page.</p>
      </div>
    );
  }

  return (
    <StepBoqView
      projectId={projectId}
      data={{ boqData, bomLines, boiState, approvedSiteExpenses, suggestions, itemCategories, itemUnits, projectHeader, viewerProfile }}
    />
  );
}

export interface StepBoqData {
  boqData: Awaited<ReturnType<typeof getStepBoqData>>;
  bomLines: any[];
  boiState: any;
  approvedSiteExpenses: number;
  suggestions: Awaited<ReturnType<typeof getItemSuggestions>>;
  itemCategories: Awaited<ReturnType<typeof listItemCategories>>;
  itemUnits: Awaited<ReturnType<typeof listItemUnits>>;
  projectHeader: Awaited<ReturnType<typeof getProjectHeader>>;
  viewerProfile: Awaited<ReturnType<typeof getUserProfile>>;
}

/** Presentational BOQ step (data already loaded). */
export function StepBoqView({ projectId, data }: { projectId: string; data: StepBoqData }) {
  const { boqData, bomLines, boiState, approvedSiteExpenses, suggestions, itemCategories, itemUnits, projectHeader, viewerProfile } = data;
  const catalogCategories = itemCategories.map((c) => ({ value: c.value, label: c.label }));
  const catalogUnits = itemUnits.map((u) => u.value);

  // Cost visibility mirrors the mig-219 masking set: only cost-visible roles
  // see prices/margins. Site supervisors (and any other project viewer) get a
  // read-only, cost-free BOQ — the RPC already NULLs cost, and this hides the
  // price columns/summaries + edit affordances so no misleading ₹0 renders.
  const COST_VISIBLE_ROLES = ['founder', 'finance', 'project_manager', 'purchase_officer', 'designer'];
  const showCost = !!viewerProfile?.role && COST_VISIBLE_ROLES.includes(viewerProfile.role);

  const hasBomLines = bomLines.length > 0;
  const hasBoqItems = boqData.type === 'items' && boqData.items.length > 0;
  const isBoqCompleted = !!boiState?.boq_completed;
  const contractedValue = Number(boiState?.contracted_value ?? 0);
  const projectCostManual = boiState?.project_cost_manual ? Number(boiState.project_cost_manual) : null;
  const estimatedSiteExpensesBudget = Number(boiState?.estimated_site_expenses_budget ?? 0);

  // Show seed button only when BOM exists but BOQ hasn't been generated
  if (!hasBoqItems) {
    return (
      <div>
        <BoqSeedButton
          projectId={projectId}
          hasBomLines={hasBomLines}
          hasVariances={false}
        />
        <div className="flex flex-col items-center justify-center py-16">
          <Calculator className="w-12 h-12 text-n-500 opacity-50 mb-3" />
          <h3 className="text-lg font-bold font-heading text-n-950 mb-1">No BOQ Items</h3>
          <p className="text-[13px] text-n-500 max-w-md text-center">
            {hasBomLines
              ? 'Click "Generate BOQ from BOM" above to create procurement items from your BOM.'
              : 'Add items in the BOI tab first, then track costs here.'}
          </p>
          {!hasBomLines && (
            <Link href={`/projects/${projectId}?tab=bom`} className="mt-3">
              <Button size="sm" variant="ghost">&larr; Go to BOI</Button>
            </Link>
          )}
        </div>
      </div>
    );
  }

  // Item-level BOQ view
  const items = boqData.items;

  // BOQ PDF inputs (download is client-side via @react-pdf/renderer).
  const pdfProject = {
    project_number: projectHeader?.project_number ?? projectId,
    customer_name: projectHeader?.customer_name ?? '',
    site_address: null as string | null,
  };
  const pdfItems = items.map((it: any) => ({
    line_number: Number(it.line_number ?? 0),
    item_category: getCategoryLabel(it.item_category),
    item_description: it.item_description ?? '',
    unit: it.unit ?? 'nos',
    quantity: Number(it.quantity ?? 0),
    unit_price: Number(it.unit_price ?? 0),
    total_price: Number(it.total_price ?? 0),
    hsn_code: it.hsn_code ?? null,
  }));
  const pdfGeneratedBy = viewerProfile?.full_name ?? 'Shiroi Energy';
  const totalValue = items.reduce((sum: number, item: any) => sum + Number(item.total_price || 0), 0);
  const totalWithoutGst = items.reduce((sum: number, item: any) => {
    const qty = Number(item.quantity || 0);
    const rate = Number(item.unit_price || 0);
    return sum + qty * rate;
  }, 0);

  // Status summary
  const statusCounts = items.reduce((acc: Record<string, number>, item: any) => {
    acc[item.procurement_status] = (acc[item.procurement_status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Unique categories for filter
  const uniqueCategories = [...new Set(items.map((item: any) => item.item_category as string))].sort();

  // Category-wise subtotals
  const categoryTotals: Record<string, { count: number; totalWithGst: number; totalWithoutGst: number }> = {};
  for (const item of items) {
    const cat = item.item_category as string;
    if (!categoryTotals[cat]) {
      categoryTotals[cat] = { count: 0, totalWithGst: 0, totalWithoutGst: 0 };
    }
    categoryTotals[cat].count++;
    categoryTotals[cat].totalWithGst += Number(item.total_price || 0);
    categoryTotals[cat].totalWithoutGst += Number(item.quantity || 0) * Number(item.unit_price || 0);
  }

  const categoryChips = uniqueCategories.map((cat) => ({
    value: cat,
    label: getCategoryLabel(cat),
    count: categoryTotals[cat]?.count ?? 0,
  }));

  // Count items with zero pricing (for auto-price button)
  const zeroPriceCount = items.filter((item: any) => !Number(item.unit_price)).length;
  const yetToFinalizeCount = statusCounts['yet_to_finalize'] ?? 0;

  return (
    <div className="space-y-4">
      {/* Completed banner */}
      {isBoqCompleted && (
        <div className="flex items-center gap-3 px-4 py-3 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          <p className="text-sm font-medium text-green-800">BOQ Budget Analysis Completed</p>
        </div>
      )}

      {/* Final Summary (5-card layout: Project Cost, Material, Site Expenses, Total, Margin) */}
      {showCost && (
        <BoqFinalSummary
          projectId={projectId}
          contractedValue={contractedValue}
          projectCostManual={projectCostManual}
          boqTotal={totalValue}
          siteExpensesApproved={approvedSiteExpenses}
          estimatedSiteExpensesBudget={estimatedSiteExpensesBudget}
          isCompleted={isBoqCompleted}
        />
      )}

      {/* Summary tiles — total cost + procurement progress (counts by status) */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-n-200 bg-n-050 px-4 py-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-n-600">
            <span>BOQ Items</span>
            <span className="text-n-500">{uniqueCategories.length} categories</span>
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-n-950">
            {items.length} <span className="text-[12px] font-medium">items</span>
          </div>
        </div>
        <div className="rounded-lg border border-n-200 bg-white px-4 py-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-n-600">
            <span>Finalized</span>
            <span className="text-n-500">of {items.length}</span>
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-[#0F766E]">
            {items.length - yetToFinalizeCount} <span className="text-[12px] font-medium">items</span>
          </div>
        </div>
        <div className="rounded-lg border border-n-200 bg-white px-4 py-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-n-600">
            <span>Yet to finalize</span>
            <span className="text-n-500">of {items.length}</span>
          </div>
          <div className="mt-1 font-mono text-lg font-bold text-shiroi-gold-dark">
            {yetToFinalizeCount} <span className="text-[12px] font-medium">items</span>
          </div>
        </div>
      </div>

      {/* Toolbar — category dropdown + Add BOQ item, then status counts + actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <BoqCategoryFilterWrapper categories={categoryChips} total={items.length} />
        {showCost && <BoqAddItemButton />}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {Object.keys(statusCounts).length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-n-500">By status:</span>
          {BOQ_STATUS_ORDER.filter((st) => statusCounts[st]).map((status) => {
            const colors = STATUS_COLORS[status] ?? { bg: '#F5F6F8', text: '#62666F', border: '#DFE2E8' };
            return (
              <span
                key={status}
                className="rounded-full border px-2 py-0.5 font-medium"
                style={{ backgroundColor: colors.bg, borderColor: colors.border, color: colors.text }}
              >
                {STATUS_LABELS[status] ?? status} · {statusCounts[status]}
              </span>
            );
          })}
        </div>
      )}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {/* Price/procurement affordances are cost-visible-only. */}
          {showCost && (
            <>
              <BoqDownloadButton project={pdfProject} items={pdfItems} generatedBy={pdfGeneratedBy} />
              <ApplyPriceBookButton projectId={projectId} zeroPriceCount={zeroPriceCount} />
              <SendToPurchaseButton projectId={projectId} yetToFinalizeCount={yetToFinalizeCount} />
            </>
          )}
          {showCost && !isBoqCompleted && <BoqCompleteButton projectId={projectId} isCompleted={false} />}
          <Link href={`/projects/${projectId}?tab=delivery`}>
            <Button size="sm" variant="ghost" className="text-xs">
              Continue to Delivery &rarr;
            </Button>
          </Link>
        </div>
      </div>

      {/* Items table */}
      <div className="overflow-hidden rounded-lg border border-n-200 bg-white">
        <div className="flex items-center justify-between border-b border-n-100 bg-n-050 px-4 py-2">
          <h3 className="flex items-center gap-2 text-[13px] font-semibold text-n-900">
            <ReceiptText className="h-4 w-4 text-shiroi-gold-dark" aria-hidden />
            Bill of Quantities
          </h3>
          <span className="font-mono text-[11px] text-n-500">
            Showing <span id="boq-showing-count">{items.length}</span> of {items.length} items
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]" id="boq-table">
            <thead>
              <tr className="border-b border-n-200 text-[11px] font-medium text-n-500 [&>th]:whitespace-nowrap">
                <th className="w-[30px] px-3 py-2 text-left font-medium">#</th>
                <th className="min-w-[240px] px-3 py-2 text-left font-medium">Item &amp; Specification</th>
                <th className="w-[90px] px-3 py-2 text-right font-medium">Qty</th>
                {showCost && <th className="w-[80px] px-3 py-2 text-right font-medium">Rate</th>}
                {showCost && <th className="w-[50px] px-3 py-2 text-right font-medium">GST%</th>}
                {showCost && <th className="w-[90px] px-3 py-2 text-right font-medium">Amt (excl.)</th>}
                {showCost && <th className="w-[90px] px-3 py-2 text-right font-medium">Total</th>}
                <th className="w-[120px] px-3 py-2 text-left font-medium">Status</th>
                {showCost && <th className="w-8 px-2 py-2"></th>}
              </tr>
            </thead>
            <tbody>
              {items.map((item: any) => {
                const qty = Number(item.quantity || 0);
                const rate = Number(item.unit_price || 0);
                const amtWithoutGst = qty * rate;
                const spec = [item.brand, item.model].filter(Boolean).join(' · ');

                return (
                  <tr key={item.id} className="boq-row group border-b border-n-100 align-middle hover:bg-n-050" data-category={item.item_category}>
                    <td className="px-3 py-2 font-mono text-n-400">{item.line_number}</td>
                    <td className="px-3 py-2">
                      <div className="font-semibold text-n-900">{item.item_description}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-n-500">
                        <span className="rounded bg-n-100 px-1.5 py-px font-medium text-n-600">{getCategoryLabel(item.item_category)}</span>
                        {spec && <span>{spec}</span>}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 text-right font-mono">
                      {showCost ? (
                        <BoqInlineEdit projectId={projectId} itemId={item.id} field="quantity" currentValue={qty} />
                      ) : (
                        <span>{qty}</span>
                      )}
                      <span className="ml-1 text-[11px] text-n-400">{item.unit}</span>
                    </td>
                    {showCost && (
                      <td className="whitespace-nowrap px-3 py-2 text-right">
                        <BoqInlineEdit projectId={projectId} itemId={item.id} field="unit_price" currentValue={rate} />
                      </td>
                    )}
                    {showCost && (
                      <td className="whitespace-nowrap px-3 py-2 text-right">
                        <BoqInlineEdit projectId={projectId} itemId={item.id} field="gst_rate" currentValue={Number(item.gst_rate)} />
                      </td>
                    )}
                    {showCost && (
                      <td className="whitespace-nowrap px-3 py-2 text-right font-mono text-n-500">{formatINR(amtWithoutGst)}</td>
                    )}
                    {showCost && (
                      <td className="whitespace-nowrap px-3 py-2 text-right font-mono font-bold text-n-950">{formatINR(Number(item.total_price))}</td>
                    )}
                    <td className="px-3 py-2">
                      <BoqItemStatusSelect projectId={projectId} itemId={item.id} currentStatus={item.procurement_status} />
                    </td>
                    {showCost && (
                      <td className="px-2 py-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <div className="flex items-center gap-0.5">
                          <BoqEditButton
                            projectId={projectId}
                            item={{
                              id: item.id,
                              item_description: item.item_description,
                              brand: item.brand,
                              model: item.model,
                              quantity: qty,
                              unit_price: rate,
                              gst_rate: Number(item.gst_rate),
                            }}
                          />
                          <BoqDeleteButton projectId={projectId} itemId={item.id} label={item.item_description} />
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}

              {/* Add item row + subtotal — cost-visible roles only */}
              {showCost && (
                <>
                  <BoqAddItemRow projectId={projectId} suggestions={suggestions} categories={catalogCategories} units={catalogUnits} />

                  <tr className="border-t-2 border-n-200 bg-n-050">
                    <td colSpan={5} className="px-3 py-2.5 text-right text-[12px] font-bold text-n-900">BOQ Subtotal</td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold text-n-700">{formatINR(totalWithoutGst)}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-sm font-bold text-n-950">{formatINR(totalValue)}</td>
                    <td colSpan={2}></td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category-wise Breakdown (cost subtotals — cost-visible roles only) */}
      {showCost && uniqueCategories.length > 1 && (
        <details className="group rounded-lg border border-n-200 bg-white">
          <summary className="cursor-pointer list-none px-4 py-2.5 text-[12px] font-semibold text-n-700 hover:bg-n-050 [&::-webkit-details-marker]:hidden">
            <span className="mr-1.5 inline-block text-n-400 transition-transform group-open:rotate-90">&rsaquo;</span>
            Category breakdown (subtotals excl. / incl. GST)
          </summary>
          <div className="border-t border-n-100">
            <div className="overflow-x-auto">
              <table className="w-full text-sm [&_td]:align-top">
                <thead>
                  <tr className="border-b border-n-200 bg-n-050">
                    <th className="px-3 py-1.5 text-left font-medium text-n-500">Category</th>
                    <th className="px-3 py-1.5 text-right font-medium text-n-500">Items</th>
                    <th className="px-3 py-1.5 text-right font-medium text-n-500">Subtotal (excl. GST)</th>
                    <th className="px-3 py-1.5 text-right font-medium text-n-500">Subtotal (incl. GST)</th>
                  </tr>
                </thead>
                <tbody>
                  {uniqueCategories.map((cat) => {
                    const totals = categoryTotals[cat];
                    if (!totals) return null;
                    return (
                      <tr key={cat} className="border-b border-n-100 hover:bg-n-050">
                        <td className="px-3 py-1.5 font-medium text-n-950">{getCategoryLabel(cat)}</td>
                        <td className="px-3 py-1.5 text-right font-mono text-n-500 whitespace-nowrap">{totals.count}</td>
                        <td className="px-3 py-1.5 text-right font-mono text-n-700 whitespace-nowrap">{formatINR(totals.totalWithoutGst)}</td>
                        <td className="px-3 py-1.5 text-right font-mono font-medium text-n-950 whitespace-nowrap">{formatINR(totals.totalWithGst)}</td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 border-n-200 bg-n-050">
                    <td className="px-3 py-1.5 font-bold text-n-950">Total</td>
                    <td className="px-3 py-1.5 text-right font-mono font-bold whitespace-nowrap">{items.length}</td>
                    <td className="px-3 py-1.5 text-right font-mono font-bold whitespace-nowrap">{formatINR(totalWithoutGst)}</td>
                    <td className="px-3 py-1.5 text-right font-mono font-bold whitespace-nowrap">{formatINR(totalValue)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      )}

      {/* Site Expenses Info Banner (monetary — cost-visible roles only) */}
      {showCost && (approvedSiteExpenses > 0 || estimatedSiteExpensesBudget > 0) && (
        <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-[12px] text-amber-800">
          <Package className="h-4 w-4 shrink-0" />
          <span>
            Site Expenses ({approvedSiteExpenses > 0 ? 'approved' : 'estimated'}): <strong>{formatINR(approvedSiteExpenses > 0 ? approvedSiteExpenses : estimatedSiteExpensesBudget)}</strong>
            {' '}&mdash; included in margin calculation above.
            {approvedSiteExpenses === 0 && estimatedSiteExpensesBudget > 0 && (
              <span className="text-xs text-amber-600"> Double-click the Site Expenses card to edit the estimate.</span>
            )}
          </span>
        </div>
      )}
    </div>
  );
}

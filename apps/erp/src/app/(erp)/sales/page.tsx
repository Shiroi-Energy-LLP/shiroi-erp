import Link from 'next/link';
import { ProposalGateBanner } from '@/components/proposal-gate-banner';
import { getLeads, getSalesEngineers } from '@/lib/leads-queries';
import type { LeadFilters } from '@/lib/leads-queries';
import {
  getLeadStageCounts,
  getLeadStageHistory,
  getPipelineCloseWindow,
} from '@/lib/leads-pipeline-queries';
import { getInternalReferrers, getReferralPartners, getExternalPartnerIds } from '@/lib/partners-queries';
import { getMyViews } from '@/lib/views-actions';
import { LeadsTableWrapper } from '@/components/leads/leads-table-wrapper';
import { LeadStageGrid } from '@/components/leads/lead-stage-grid';
import { SalesViewToggle } from '@/components/leads/sales-view-toggle';
import { PipelineSummary } from '@/components/leads/pipeline-summary';
import { getDefaultColumns } from '@/components/data-table/column-config';
import { Button, Eyebrow } from '@repo/ui';
import { SearchInput } from '@/components/search-input';
import { FilterSelect } from '@/components/filter-select';
import { FilterBar } from '@/components/filter-bar';
import { FilterMultiSelect } from '@/components/filter-multi-select';
import { FilterRange } from '@/components/filter-range';
import { STAGE_LABELS } from '@/lib/leads-helpers';
import { parseSalesViewMode } from '@/lib/lead-stage-progress';
import { LeadWorkspace } from '@/components/leads/workspace/lead-workspace';
import { parseLeadPanelTab } from '@/components/leads/detail/lead-tab-body';
import { Plus } from 'lucide-react';
import type { Database } from '@repo/types/database';

type LeadStatus = Database['public']['Enums']['lead_status'];

/**
 * Status options for the multi-select filter.
 * Excludes terminal/legacy stages: converted, proposal_sent, disqualified.
 */
const TERMINAL_FILTER_STAGES: LeadStatus[] = ['converted', 'proposal_sent', 'disqualified'];

const STATUS_FILTER_OPTIONS = (
  Object.entries(STAGE_LABELS) as [LeadStatus, string][]
)
  .filter(([s]) => !TERMINAL_FILTER_STAGES.includes(s))
  .map(([value, label]) => ({ value, label }));

/**
 * /sales page — consolidated replacement for /leads + /proposals.
 *
 * Phase C additions: multi-status filter, kWp range filter, closure-date
 * range filter, referrer filter (Vivek/Management/external), and clickable
 * "Closing This Week" + "Closing This Month" KPI cards with kWp + ₹ breakdown.
 */
interface SalesPageProps {
  searchParams: Promise<{
    status?: string;
    source?: string;
    segment?: string;
    search?: string;
    assignedTo?: string;
    referrer?: string;
    referredBy?: string;
    kwpMin?: string;
    kwpMax?: string;
    closeFrom?: string;
    closeTo?: string;
    closing?: string;
    page?: string;
    sort?: string;
    dir?: string;
    view?: string;
    archived?: string;
    /** 'stages' = stage grid ("Gantt view"); anything else = list. */
    mode?: string;
    /** Workspace: lead id to open beside the filtered list. */
    open?: string;
    /** Workspace: which lead tab is selected. */
    ltab?: string;
  }>;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function leadClient(l: { company_name?: unknown; customer_name?: unknown }): string {
  return String(l.company_name ?? l.customer_name ?? '—');
}

export default async function SalesPage({ searchParams }: SalesPageProps) {
  const params = await searchParams;
  const page = parseInt(params.page ?? '1', 10);
  const isArchived = params.archived === 'true';
  const mode = parseSalesViewMode(params.mode);

  // This week window (Monday - Sunday)
  const now = new Date();
  const dayOfWeek = now.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(now);
  monday.setDate(now.getDate() + mondayOffset);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const weekStart = monday.toISOString().split('T')[0]!;
  const weekEnd = sunday.toISOString().split('T')[0]!;

  // This month window (today — last day of current month, Asia/Kolkata approximated via UTC)
  const monthStart = now.toISOString().split('T')[0]!;
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const monthEnd = lastDayOfMonth.toISOString().split('T')[0]!;

  // Parse multi-status filter (comma-separated URL param)
  const statusParam = params.status;
  const statusFilter: LeadStatus | LeadStatus[] | undefined = statusParam
    ? statusParam.includes(',')
      ? (statusParam.split(',').filter(Boolean) as LeadStatus[])
      : (statusParam as LeadStatus)
    : undefined;

  // Parse kWp range
  const kwpMin = params.kwpMin ? parseFloat(params.kwpMin) : undefined;
  const kwpMax = params.kwpMax ? parseFloat(params.kwpMax) : undefined;

  const referrerParam = params.referrer;
  const referredByParam = params.referredBy === 'clients' ? 'clients' as const : undefined;

  // Pre-resolve the two fetches getLeads may depend on. internalReferrers is
  // needed for the referrer dropdown regardless; externalPartnerIds only for the
  // "referred by clients" filter. Resolving them first lets getLeads (the heaviest
  // query) run in the SAME parallel batch as the summary fetches below, instead of
  // waterfalling sequentially after all of them.
  const [internalReferrers, externalPartnerIds] = await Promise.all([
    getInternalReferrers(),
    referredByParam === 'clients' ? getExternalPartnerIds() : Promise.resolve([] as string[]),
  ]);

  // Resolve internal_all sentinel → IDs
  const referrerIds: string[] | undefined =
    referrerParam === 'internal_all' ? internalReferrers.map((r) => r.id) : undefined;

  const closingParam = params.closing === 'this_week' || params.closing === 'this_month'
    ? params.closing
    : undefined;

  const leadsFilters: LeadFilters = {
    status: statusFilter,
    source: params.source as LeadFilters['source'] | undefined,
    segment: params.segment || undefined,
    search: params.search || undefined,
    assignedTo: params.assignedTo || undefined,
    referrer: referrerParam && referrerParam !== 'internal_all' ? referrerParam : undefined,
    referrerIds,
    referredBy: referredByParam,
    externalPartnerIds: referredByParam === 'clients' ? externalPartnerIds : undefined,
    kwpMin,
    kwpMax,
    closeFrom: params.closeFrom || undefined,
    closeTo: params.closeTo || undefined,
    closing: closingParam,
    archivedOnly: isArchived,
    page,
    pageSize: 50,
    sort: params.sort || undefined,
    dir: (params.dir as 'asc' | 'desc') || undefined,
  };

  // A lead is open → the workspace (filtered list + lead panel) replaces the page.
  const openId = params.open && UUID_RE.test(params.open) ? params.open : null;
  if (openId) {
    const listResult = await getLeads(leadsFilters);
    return (
      <LeadWorkspace
        leadId={openId}
        tab={parseLeadPanelTab(params.ltab)}
        list={{
          rows: listResult.data.map((l) => ({
            id: l.id as string,
            client: leadClient(l),
            project_name: (l.project_name as string | null) ?? null,
            estimated_size_kwp: (l.estimated_size_kwp as number | null) ?? null,
            city: (l.city as string | null) ?? null,
            status: l.status as LeadStatus,
          })),
          total: listResult.total,
          page: listResult.page,
          totalPages: listResult.totalPages,
        }}
      />
    );
  }

  // Main batch — getLeads (the heaviest query) now runs in parallel with the
  // summary/display fetches rather than waterfalling after them.
  // (The redundant getLeadsClosingBetween scan was dropped: the "closing this week"
  // count comes from closingThisWeekWindow.leadCount, which the week RPC returns.)
  const [
    views,
    stageCounts,
    employees,
    externalReferrers,
    closingThisWeekWindow,
    closingThisMonthWindow,
    result,
  ] = await Promise.all([
    getMyViews('leads'),
    getLeadStageCounts(),
    getSalesEngineers(),
    getReferralPartners(),
    getPipelineCloseWindow(weekStart, weekEnd),
    getPipelineCloseWindow(monthStart, monthEnd),
    getLeads(leadsFilters),
  ]);

  // Stage grid only: every status each lead on this page has moved into.
  const stageHistory =
    mode === 'stages'
      ? await getLeadStageHistory(result.data.map((l) => l.id as string))
      : {};

  const currentFilters: Record<string, string> = {};
  if (params.status) currentFilters.status = params.status;
  if (params.source) currentFilters.source = params.source;
  if (params.segment) currentFilters.segment = params.segment;
  if (params.search) currentFilters.search = params.search;
  if (params.assignedTo) currentFilters.assignedTo = params.assignedTo;
  if (params.referrer) currentFilters.referrer = params.referrer;
  if (params.kwpMin) currentFilters.kwpMin = params.kwpMin;
  if (params.kwpMax) currentFilters.kwpMax = params.kwpMax;
  if (params.closeFrom) currentFilters.closeFrom = params.closeFrom;
  if (params.closeTo) currentFilters.closeTo = params.closeTo;

  const activeView = params.view
    ? views.find((v: any) => v.id === params.view)
    : views.find((v: any) => v.is_default) ?? null;
  const viewCols = activeView?.columns as string[] | undefined;
  const visibleColumns = viewCols && viewCols.length > 0
    ? viewCols
    : getDefaultColumns('leads');

  // Build referrer FILTER dropdown options (used by the filter chip at top
  // of the table; includes "All Sources" + "internal_all" sentinel choices).
  const referrerOptions: { value: string; label: string; disabled?: boolean }[] = [
    { value: '', label: 'All Sources' },
    { value: 'internal_all', label: 'All Internal (Vivek / Mgmt)' },
    ...internalReferrers.map((r) => ({ value: r.id, label: `  ${r.partner_name}` })),
    ...(externalReferrers.length > 0
      ? [{ value: '__divider__', label: '── External Partners ──', disabled: true }]
      : []),
    ...externalReferrers.map((r) => ({ value: r.id, label: r.partner_name })),
  ];

  // Build referrer CELL-EDIT dropdown options (used by the inline-edit select
  // in the Referrer column on each row). No sentinel values — just a "no
  // referrer" empty choice, then MGMT REF-prefixed internal partners, then
  // external ones. Translates to channel_partner_id on save in the wrapper.
  const partnerCellOptions: { value: string; label: string }[] = [
    { value: '', label: '— No referrer —' },
    ...internalReferrers.map((r) => ({ value: r.id, label: `[MGMT REF] ${r.partner_name}` })),
    ...externalReferrers.map((r) => ({ value: r.id, label: r.partner_name })),
  ];

  // Every param the grid's pagination links must keep.
  const gridParams: Record<string, string> = { ...currentFilters, mode: 'stages' };
  if (params.referredBy) gridParams.referredBy = params.referredBy;
  if (params.closing) gridParams.closing = params.closing;
  if (params.archived) gridParams.archived = params.archived;
  if (params.sort) gridParams.sort = params.sort;
  if (params.dir) gridParams.dir = params.dir;

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      <ProposalGateBanner />

      {/* Title row: title · List / Gantt toggle · Add Lead */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <Eyebrow className="mb-1">SALES PIPELINE</Eyebrow>
          <h1 className="text-2xl font-bold text-n-900">Sales &amp; Lead Pipeline</h1>
        </div>
        <div className="flex items-center gap-2">
          <SalesViewToggle mode={mode} />
          <Link href="/sales/new">
            <Button>
              <Plus className="mr-1.5 h-4 w-4" aria-hidden />
              Add Lead
            </Button>
          </Link>
        </div>
      </div>

      <PipelineSummary
        stageCounts={stageCounts}
        closingThisWeekCount={closingThisWeekWindow.leadCount}
        weekStart={weekStart}
        weekEnd={weekEnd}
        monthStart={monthStart}
        monthEnd={monthEnd}
        closingThisWeek={closingThisWeekWindow}
        closingThisMonth={closingThisMonthWindow}
      />

      {/* Filters: search, segment and status first (as in the design), then the rest. */}
      <FilterBar
        basePath={mode === 'stages' ? '/sales?mode=stages' : '/sales'}
        filterParams={['search', 'source', 'segment', 'assignedTo', 'status', 'referrer', 'referredBy', 'kwpMin', 'kwpMax', 'closeFrom', 'closeTo']}
      >
        <SearchInput placeholder="Search name or phone..." className="w-56 h-9 text-sm" />

        <FilterSelect paramName="segment" className="w-36 h-9 text-sm">
          <option value="">All Segments</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
          <option value="industrial">Industrial</option>
        </FilterSelect>

        <FilterMultiSelect paramName="status" label="Status" options={STATUS_FILTER_OPTIONS} />

        <FilterSelect paramName="source" className="w-36 h-9 text-sm">
          <option value="">All Sources</option>
          <option value="referral">Referral</option>
          <option value="website">Website</option>
          <option value="builder_tie_up">Builder Tie-up</option>
          <option value="channel_partner">Channel Partner</option>
          <option value="cold_call">Cold Call</option>
          <option value="exhibition">Exhibition</option>
          <option value="social_media">Social Media</option>
          <option value="walkin">Walk-in</option>
        </FilterSelect>

        <FilterSelect paramName="referrer" className="w-48 h-9 text-sm">
          {referrerOptions.map((opt) => (
            <option key={opt.value || 'all'} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect paramName="referredBy" className="w-44 h-9 text-sm">
          <option value="">All Referrals</option>
          <option value="clients">Referred by Clients</option>
        </FilterSelect>

        <FilterRange label="kWp" minParam="kwpMin" maxParam="kwpMax" type="number" minPlaceholder="Min" maxPlaceholder="Max" />

        <FilterRange label="Closing" minParam="closeFrom" maxParam="closeTo" type="date" />
      </FilterBar>

      {(closingParam || referredByParam) && (
        <div className="flex items-center gap-2">
          {closingParam && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-shiroi-gold/40 bg-shiroi-gold/10 px-3 py-1 text-xs font-medium text-shiroi-gold-dark">
              {closingParam === 'this_week' ? 'Closing this week' : 'Closing this month'}
              <Link href="/sales" className="ml-1 text-shiroi-gold-dark/70 hover:text-shiroi-gold-dark" aria-label="Clear filter">
                ×
              </Link>
            </span>
          )}
          {referredByParam === 'clients' && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-p-300 bg-p-50 px-3 py-1 text-xs font-medium text-p-700">
              Referred by Clients
              <Link href="/sales" className="ml-1 text-p-400 hover:text-p-700" aria-label="Clear filter">
                ×
              </Link>
            </span>
          )}
        </div>
      )}

      <div className="min-h-[24rem] flex-1">
        {mode === 'stages' ? (
          <LeadStageGrid
            leads={result.data.map((l) => ({
              id: l.id as string,
              customer_name: l.customer_name as string,
              company_name: (l.company_name as string | null) ?? null,
              project_name: (l.project_name as string | null) ?? null,
              estimated_size_kwp: (l.estimated_size_kwp as number | null) ?? null,
              status: l.status as LeadStatus,
            }))}
            history={stageHistory}
            total={result.total}
            page={result.page}
            totalPages={result.totalPages}
            params={gridParams}
          />
        ) : (
          <LeadsTableWrapper
            data={result.data}
            total={result.total}
            page={result.page}
            pageSize={result.pageSize}
            totalPages={result.totalPages}
            sortColumn={params.sort}
            sortDirection={params.dir}
            currentFilters={currentFilters}
            views={views}
            activeViewId={params.view ?? activeView?.id ?? null}
            visibleColumns={visibleColumns}
            employees={employees}
            partnerOptions={partnerCellOptions}
          />
        )}
      </div>
    </div>
  );
}

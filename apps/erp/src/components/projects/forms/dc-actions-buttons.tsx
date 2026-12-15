'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Button, Badge } from '@repo/ui';
import { Download, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { submitDeliveryChallan } from '@/lib/project-step-actions';

// ── PDF Download Button ──

export function DcDownloadButton({ projectId, dcId, dcLabel }: { projectId: string; dcId: string; dcLabel: string }) {
  const [loading, setLoading] = React.useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const res = await fetch(`/api/projects/${projectId}/dc/${dcId}`, {
        method: 'GET',
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Couldn't download the delivery challan PDF. Try again." }));
        alert(err.error || "Couldn't download the delivery challan PDF. Try again.");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${dcLabel.replace(/\//g, '-')}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('[DcDownloadButton] Download failed:', err);
      alert("Couldn't download the delivery challan PDF. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      className="h-7 px-2 text-xs text-p-600 hover:text-p-700"
      onClick={handleDownload}
      disabled={loading}
      title={`Download ${dcLabel} PDF`}
    >
      <Download className="h-3 w-3 mr-1" />
      {loading ? '...' : 'PDF'}
    </Button>
  );
}

// ── Submit (Finalize) DC Button ──

export function DcSubmitButton({ projectId, challanId }: { projectId: string; challanId: string }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit() {
    if (!confirm('Submit and finalize this Delivery Challan? Status will change to "Dispatched".')) return;
    setLoading(true);
    setError(null);
    const result = await submitDeliveryChallan({ projectId, challanId });
    setLoading(false);
    if (result.success) {
      router.refresh();
    } else {
      setError(result.error ?? "Couldn't submit the delivery challan. Try again.");
    }
  }

  return (
    <div className="flex items-center gap-1">
      <Button
        size="sm"
        variant="ghost"
        className="h-7 px-2 text-xs text-green-600 hover:text-green-700"
        onClick={handleSubmit}
        disabled={loading}
        title="Submit DC"
      >
        <Send className="h-3 w-3 mr-1" />
        {loading ? '...' : 'Submit'}
      </Button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}

// ── DC Expandable Detail Row ──

interface DcDetailProps {
  dc: {
    id: string;
    dc_number: string;
    dc_date: string;
    dispatch_from: string | null;
    dispatch_to: string | null;
    vehicle_number: string | null;
    driver_name: string | null;
    driver_phone: string | null;
    notes: string | null;
    status: string;
    delivery_challan_items: {
      id: string;
      item_description: string;
      item_category?: string | null;
      hsn_code?: string | null;
      quantity: number;
      unit: string;
    }[];
  };
  projectId: string;
  dcLabel: string;
}

export function DcExpandableRow({ dc, projectId, dcLabel }: DcDetailProps) {
  const [expanded, setExpanded] = React.useState(false);
  const items = dc.delivery_challan_items ?? [];
  const totalQty = items.reduce((sum, i) => sum + Number(i.quantity), 0);

  return (
    <>
      {/* Toggle row */}
      <tr
        className="border-b border-n-100 hover:bg-n-50 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <td className="px-2 py-2 font-mono font-bold text-p-600 whitespace-nowrap">
          <div className="flex items-center gap-1">
            {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            {dcLabel}
          </div>
        </td>
        <td className="px-2 py-2 font-mono text-n-700 whitespace-nowrap">{dc.dc_number}</td>
        <td className="px-2 py-2 text-n-700 whitespace-nowrap">
          {dc.dc_date ? new Date(dc.dc_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '\u2014'}
        </td>
        <td className="px-2 py-2 text-n-600 max-w-[240px]">
          {dc.dispatch_to || '\u2014'}
        </td>
        <td className="px-2 py-2 text-center font-mono whitespace-nowrap">{items.length}</td>
        <td className="px-2 py-2 whitespace-nowrap">
          <Badge
            variant={dc.status === 'delivered' ? 'success' : dc.status === 'dispatched' ? 'warning' : 'neutral'}
            className="capitalize text-xs"
          >
            {dc.status.replace(/_/g, ' ')}
          </Badge>
        </td>
        <td className="px-2 py-2" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-1">
            <DcDownloadButton projectId={projectId} dcId={dc.id} dcLabel={dc.dc_number} />
            {dc.status === 'draft' && (
              <DcSubmitButton projectId={projectId} challanId={dc.id} />
            )}
          </div>
        </td>
      </tr>

      {/* Expanded detail */}
      {expanded && (
        <tr className="border-b border-n-200 bg-n-050">
          <td colSpan={7} className="px-4 py-3">
            <div className="space-y-3">
              {/* Items table with HSN Code */}
              <div>
                <p className="text-xs font-bold text-n-500 uppercase tracking-wide mb-2">Item Details</p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-n-200">
                      <th className="px-2 py-1 text-left font-medium text-n-500 w-[30px]">S.No</th>
                      <th className="px-2 py-1 text-left font-medium text-n-500">Item Description</th>
                      <th className="px-2 py-1 text-left font-medium text-n-500 w-[100px]">HSN Code</th>
                      <th className="px-2 py-1 text-right font-medium text-n-500 w-[80px]">Quantity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item: any, idx: number) => (
                      <tr key={item.id} className="border-b border-n-100">
                        <td className="px-2 py-1 font-mono text-n-400">{idx + 1}</td>
                        <td className="px-2 py-1 text-n-950">{item.item_description}</td>
                        <td className="px-2 py-1 font-mono text-n-500">{item.hsn_code || '\u2014'}</td>
                        <td className="px-2 py-1 text-right font-mono">{item.quantity} {item.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-n-300 bg-n-50">
                      <td colSpan={3} className="px-2 py-1 font-bold text-n-950">Total Items: {items.length}</td>
                      <td className="px-2 py-1 text-right font-mono font-bold">{totalQty} Nos</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Transport + notes */}
              <div className="flex gap-6 text-xs">
                {dc.driver_name && (
                  <span><strong>Driver:</strong> {dc.driver_name} {dc.driver_phone ? `(${dc.driver_phone})` : ''}</span>
                )}
                {dc.vehicle_number && (
                  <span><strong>Vehicle:</strong> {dc.vehicle_number}</span>
                )}
                {dc.notes && (
                  <span><strong>Notes:</strong> {dc.notes}</span>
                )}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

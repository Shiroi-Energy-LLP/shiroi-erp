import { Card, CardContent, CardHeader, CardTitle } from '@repo/ui';
import { formatDate, formatINR } from '@repo/ui/formatters';
import { getLeadQuoteRevisions } from '@/lib/lead-quote-queries';
import { QUOTE_STATUS_OPTIONS, optionLabel } from '@/lib/lead-field-constants';
import { AttachQuoteSlideOver } from '@/components/leads/attach-quote-slide-over';

const STATUS_PILL: Record<string, string> = {
  sent: 'bg-blue-50 text-blue-700',
  draft: 'bg-n-100 text-n-700',
  approved: 'bg-emerald-50 text-emerald-700',
  revised: 'bg-amber-50 text-amber-800',
};

/** Quote tab: outside quote PDFs attached to the lead (mig 228), newest first. */
export async function LeadQuoteRevisionsCard({ leadId, leadLabel }: { leadId: string; leadLabel: string }) {
  const revisions = await getLeadQuoteRevisions(leadId);
  const nextRevision = `R${revisions.length + 1}`;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <CardTitle className="text-base">Quote Revision History ({revisions.length})</CardTitle>
        <AttachQuoteSlideOver leadId={leadId} leadLabel={leadLabel} nextRevision={nextRevision} />
      </CardHeader>
      <CardContent className="p-0">
        {revisions.length === 0 ? (
          <p className="px-6 pb-6 text-sm text-n-500">No outside quotes attached yet. Use Attach Quote to add a PDF.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-n-200 bg-n-50 text-left text-xs font-semibold text-n-600">
                  <th className="px-4 py-2">Revision</th>
                  <th className="px-4 py-2 text-right">Amount</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">File</th>
                  <th className="px-4 py-2">Added</th>
                  <th className="px-4 py-2">By</th>
                </tr>
              </thead>
              <tbody>
                {revisions.map((r) => (
                  <tr key={r.id} className="border-b border-n-100 last:border-0">
                    <td className="px-4 py-2 font-semibold text-n-900">{r.revision_label}</td>
                    <td className="px-4 py-2 text-right font-medium text-n-900">{formatINR(r.quote_amount)}</td>
                    <td className="px-4 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_PILL[r.quote_status] ?? 'bg-n-100 text-n-700'}`}>
                        {optionLabel(QUOTE_STATUS_OPTIONS, r.quote_status)}
                      </span>
                    </td>
                    <td className="max-w-[14rem] truncate px-4 py-2">
                      {r.file_url ? (
                        <a href={r.file_url} target="_blank" rel="noopener noreferrer" className="text-p-600 hover:underline">
                          {r.file_name ?? 'Open'}
                        </a>
                      ) : (
                        <span className="text-n-400">{r.file_name ?? '—'}</span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-n-600">{formatDate(r.created_at)}</td>
                    <td className="px-4 py-2 text-n-600">{r.created_by_name ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

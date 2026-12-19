'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Paperclip } from 'lucide-react';
import { Button, Input, Label, Select } from '@repo/ui';
import { SlideOver } from '@/components/leads/slide-over';
import { attachLeadQuoteRevision } from '@/lib/lead-quote-actions';
import { QUOTE_STATUS_OPTIONS } from '@/lib/lead-field-constants';

/** "Attach Quote" button + slide-over: revision, amount, status and the quote file. */
export function AttachQuoteSlideOver({ leadId, leadLabel, nextRevision }: { leadId: string; leadLabel: string; nextRevision: string }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set('leadId', leadId);
    setError(null);
    startTransition(async () => {
      const res = await attachLeadQuoteRevision(fd);
      if (!res.success) {
        setError(res.error ?? 'Could not attach the quote');
        return;
      }
      setOpen(false);
      router.refresh();
    });
  }

  return (
    <>
      <Button size="sm" variant="outline" onClick={() => { setError(null); setOpen(true); }}>
        <Paperclip className="mr-1 h-3.5 w-3.5" aria-hidden />
        Attach Quote
      </Button>
      <SlideOver open={open} onOpenChange={setOpen} eyebrow="Quote revision" title="Attach Quote" description={leadLabel}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="quote-revision" className="text-xs text-n-600">Revision *</Label>
              <Input id="quote-revision" name="revision" defaultValue={nextRevision} required maxLength={40} className="h-9 text-sm" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="quote-status" className="text-xs text-n-600">Quote Status</Label>
              <Select id="quote-status" name="status" defaultValue="sent" className="h-9 text-sm">
                {QUOTE_STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </Select>
            </div>
          </div>
          <div className="space-y-1">
            <Label htmlFor="quote-amount" className="text-xs text-n-600">Quote Amount (₹) *</Label>
            <Input id="quote-amount" name="amount" type="number" min="0" step="0.01" required inputMode="decimal" className="h-9 text-sm" />
          </div>
          <div className="space-y-1">
            <Label htmlFor="quote-file" className="text-xs text-n-600">Quote PDF / Document * (max 20 MB)</Label>
            <Input id="quote-file" name="file" type="file" required accept=".pdf,.doc,.docx,.xls,.xlsx,application/pdf" className="text-sm" />
          </div>
          <div className="flex justify-end gap-2 border-t border-n-200 pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={isPending}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? 'Uploading…' : 'Save Quote'}</Button>
          </div>
        </form>
      </SlideOver>
    </>
  );
}

'use server';

import { revalidatePath } from 'next/cache';
import Decimal from 'decimal.js';
import { createClient } from '@repo/supabase/server';
import { ok, err, type ActionResult } from './types/actions';
import { uploadProjectDocument, softDeleteDocument } from '@/lib/documents-actions';
import { isQuoteRevisionStatus } from '@/lib/lead-field-constants';

/**
 * Attach an outside quote PDF to a lead (Quote tab → Attach Quote).
 * FormData: leadId, revision, amount, status, file.
 * The file goes through uploadProjectDocument (documents row, category
 * proposal_pdf); then a lead_quote_revisions row holds revision / amount /
 * status. If that insert fails the document is soft-deleted again.
 */
export async function attachLeadQuoteRevision(formData: FormData): Promise<ActionResult<{ id: string }>> {
  const op = '[attachLeadQuoteRevision]';
  const leadId = String(formData.get('leadId') ?? '');
  const revision = String(formData.get('revision') ?? '').trim();
  const amountRaw = String(formData.get('amount') ?? '').trim();
  const status = String(formData.get('status') ?? 'sent');
  const file = formData.get('file');

  if (!leadId) return err('Missing lead');
  if (!revision) return err('Revision is required');
  if (revision.length > 40) return err('Revision is too long (max 40 characters)');
  if (!isQuoteRevisionStatus(status)) return err('Invalid quote status');
  if (!(file instanceof File) || file.size === 0) return err('Choose the quote PDF or document');

  let amount: Decimal;
  try {
    amount = new Decimal(amountRaw.replace(/,/g, ''));
  } catch {
    return err('Quote amount must be a number');
  }
  if (!amount.isFinite() || amount.isNegative()) return err('Quote amount must be zero or more');

  try {
    const upload = new FormData();
    upload.set('file', file);
    upload.set('entityType', 'lead');
    upload.set('entityId', leadId);
    upload.set('category', 'proposal_pdf');
    const uploaded = await uploadProjectDocument(upload);
    if (!uploaded.success) return uploaded;

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const { data: employee } = user
      ? await supabase.from('employees').select('id').eq('profile_id', user.id).maybeSingle()
      : { data: null };

    const id = crypto.randomUUID();
    const { error } = await supabase.from('lead_quote_revisions').insert({
      id,
      lead_id: leadId,
      document_id: uploaded.data.id,
      revision_label: revision,
      quote_amount: amount.toDecimalPlaces(2).toNumber(),
      quote_status: status,
      created_by: employee?.id ?? null,
    });

    if (error) {
      console.error(`${op} Insert failed`, { leadId, code: error.code, message: error.message, timestamp: new Date().toISOString() });
      await softDeleteDocument(uploaded.data.id);
      return err(error.message, error.code);
    }

    revalidatePath(`/sales/${leadId}/proposal`);
    revalidatePath(`/leads/${leadId}/proposal`);
    revalidatePath('/sales');
    return ok({ id });
  } catch (e) {
    console.error(`${op} threw`, { leadId, error: e instanceof Error ? e.message : String(e), timestamp: new Date().toISOString() });
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

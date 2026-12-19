import { createClient } from '@repo/supabase/server';
import type { Database } from '@repo/types/database';
import { asDocsClient, attachOpenUrls, type DocumentRow } from '@/lib/documents-queries';

type QuoteRevisionRow = Database['public']['Tables']['lead_quote_revisions']['Row'];

export interface LeadQuoteRevision extends QuoteRevisionRow {
  created_by_name: string | null;
  file_name: string | null;
  file_url: string | null;
}

/**
 * Outside quote PDFs attached to a lead (mig 228), newest first, with a
 * signed open-URL for each file. Returns [] on error so the Quote tab still
 * renders (e.g. before mig 228 has been applied).
 */
export async function getLeadQuoteRevisions(leadId: string): Promise<LeadQuoteRevision[]> {
  const op = '[getLeadQuoteRevisions]';
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('lead_quote_revisions')
    .select('*, employees!lead_quote_revisions_created_by_fkey(full_name)')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error(`${op} Query failed`, { leadId, code: error.code, message: error.message, timestamp: new Date().toISOString() });
    return [];
  }
  if (!data || data.length === 0) return [];

  const docIds = data.map((r) => r.document_id).filter((x): x is string => !!x);
  let docs: DocumentRow[] = [];
  if (docIds.length > 0) {
    const { data: docRows, error: docError } = await asDocsClient(supabase)
      .from('documents')
      .select('*')
      .in('id', docIds)
      .is('deleted_at', null);
    if (docError) {
      console.error(`${op} Documents query failed`, { leadId, code: docError.code, message: docError.message, timestamp: new Date().toISOString() });
    } else if (docRows) {
      docs = docRows;
    }
  }
  const withUrls = await attachOpenUrls(docs);
  const byId = new Map(withUrls.map((d) => [d.id, d]));

  return data.map(({ employees, ...row }) => {
    const doc = row.document_id ? byId.get(row.document_id) : undefined;
    return {
      ...row,
      created_by_name: (employees as { full_name: string } | null)?.full_name ?? null,
      file_name: doc?.name ?? null,
      file_url: doc?.signed_url ?? null,
    };
  });
}

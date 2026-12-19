'use server';

import { createClient } from '@repo/supabase/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import type { Database } from '@repo/types/database';
import { ok, err, type ActionResult } from './types/actions';
import { routeLeadAndAssign } from '@/lib/ai/lead-router';
import { emitErpEvent } from '@/lib/n8n/emit';
import { isMountingType, isSystemCategory } from '@/lib/lead-field-constants';

type LeadStatus = Database['public']['Enums']['lead_status'];
type CustomerSegment = Database['public']['Enums']['customer_segment'];
type LeadSource = Database['public']['Enums']['lead_source'];
type SystemType = Database['public']['Enums']['system_type'];

export interface CreateLeadInput {
  customer_name: string;
  phone: string;
  email?: string | null;
  city: string;
  state?: string;
  pincode?: string | null;
  address_line1?: string | null;
  address_line2?: string | null;
  segment: CustomerSegment;
  source: LeadSource;
  system_type?: SystemType | null;
  estimated_size_kwp?: number | null;
  expected_close_date?: string | null;
  map_link?: string | null;
  notes?: string | null;
  channel_partner_id?: string | null;
}

/**
 * Create a new lead and fire-and-forget AI routing.
 *
 * This server action is the preferred path for all lead creation — it ensures
 * AI routing fires on every new lead regardless of source.
 */
export async function createLead(
  input: CreateLeadInput,
): Promise<ActionResult<{ id: string }>> {
  const op = '[createLead]';
  try {
    const supabase = await createClient();
    const newId = crypto.randomUUID();

    const { error: insertError } = await supabase.from('leads').insert({
      id: newId,
      customer_name: input.customer_name.trim(),
      phone: input.phone,
      email: input.email?.trim() || null,
      city: input.city.trim(),
      state: input.state || 'Tamil Nadu',
      pincode: input.pincode?.trim() || null,
      address_line1: input.address_line1?.trim() || null,
      address_line2: input.address_line2?.trim() || null,
      segment: input.segment,
      source: input.source,
      system_type: input.system_type ?? null,
      estimated_size_kwp: input.estimated_size_kwp ?? null,
      expected_close_date: input.expected_close_date || null,
      map_link: input.map_link?.trim() || null,
      notes: input.notes?.trim() || null,
      channel_partner_id: input.channel_partner_id ?? null,
      status: 'new' as const,
    });

    if (insertError) {
      console.error(`${op} Insert failed`, { error: insertError, timestamp: new Date().toISOString() });
      return err(insertError.message, insertError.code);
    }

    revalidatePath('/leads');
    revalidatePath('/sales');

    // Fire-and-forget AI routing — must not block or fail lead creation.
    void routeLeadAndAssign(newId);

    // Fire-and-forget event bus emit — n8n router fans out to sales head
    // digest, lead-routed downstream notifications, etc.
    void emitErpEvent('lead.created', {
      lead_id: newId,
      lead_name: input.customer_name.trim(),
      lead_phone: input.phone,
      lead_source: input.source,
      segment: input.segment,
      city: input.city.trim(),
      estimated_size_kwp: input.estimated_size_kwp ?? null,
      erp_url: `https://erp.shiroienergy.com/sales/${newId}`,
    });

    return ok({ id: newId });
  } catch (e) {
    console.error(`${op} threw`, { error: e, timestamp: new Date().toISOString() });
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

/**
 * Rename a lead (correct a mis-typed customer name) from the lead detail page.
 *
 * Single-lead UPDATE — relies on the `leads` UPDATE RLS (founder,
 * marketing_manager, sales_engineer per mig 088) for authorization, plus the
 * mandatory zero-rows guard: Supabase returns success on RLS-blocked UPDATEs,
 * so we `.select('id')` and treat an empty result as "Update blocked"
 * (silent-RLS-failure footgun documented in docs/modules/sales.md).
 */
export async function renameLead(
  leadId: string,
  newName: string,
): Promise<ActionResult<void>> {
  const op = '[renameLead]';
  try {
    if (!leadId) return err('Missing lead ID');

    const trimmed = newName.trim();
    if (!trimmed) return err('Name cannot be empty');
    if (trimmed.length > 150) return err('Name is too long (max 150 characters)');

    const supabase = await createClient();

    const { data: updatedRows, error } = await supabase
      .from('leads')
      .update({ customer_name: trimmed, updated_at: new Date().toISOString() })
      .eq('id', leadId)
      .select('id');

    if (error) {
      console.error(`${op} Failed`, {
        code: error.code,
        message: error.message,
        leadId,
        timestamp: new Date().toISOString(),
      });
      return err(error.message, error.code);
    }

    if (!updatedRows || updatedRows.length === 0) {
      console.error(`${op} 0 rows affected — RLS blocked or lead missing`, {
        leadId,
        timestamp: new Date().toISOString(),
      });
      return err('Update blocked — permission denied or lead missing', 'NO_ROWS_AFFECTED');
    }

    // Propagate the corrected name to the detail header, breadcrumb, and both list tables.
    revalidatePath(`/sales/${leadId}`);
    revalidatePath(`/leads/${leadId}`);
    revalidatePath('/sales');
    revalidatePath('/leads');
    return ok(undefined);
  } catch (e) {
    console.error(`${op} threw`, {
      error: e instanceof Error ? e.message : String(e),
      leadId,
      timestamp: new Date().toISOString(),
    });
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

/**
 * Tiny invalidation helper called from client components (e.g. status-change.tsx)
 * that write lead.status directly via the browser Supabase client.
 * Those components cannot call revalidateTag themselves — so they call this
 * server action after a successful write to flush the stage-count cache.
 */
export async function invalidateLeadStageCounts(): Promise<void> {
  revalidateTag('lead-stage-counts');
}

/**
 * Companion to the cache-flush helper above — also fires the
 * `lead.stage_changed` event so n8n notification workflows can react.
 * Called from client components after they update lead.status directly.
 * Fire-and-forget; never throws.
 */
export async function notifyLeadStageChanged(input: {
  leadId: string;
  newStatus: LeadStatus;
  previousStatus?: LeadStatus | null;
}): Promise<void> {
  const op = '[notifyLeadStageChanged]';
  try {
    const supabase = await createClient();
    const { data: lead } = await supabase
      .from('leads')
      .select('id, customer_name, phone, assigned_to')
      .eq('id', input.leadId)
      .maybeSingle();
    if (!lead) return;

    void emitErpEvent('lead.stage_changed', {
      lead_id: lead.id,
      lead_name: lead.customer_name,
      lead_phone: lead.phone,
      new_status: input.newStatus,
      previous_status: input.previousStatus ?? null,
      assigned_to: lead.assigned_to,
      erp_url: `https://erp.shiroienergy.com/sales/${lead.id}`,
    });
  } catch (e) {
    console.error(`${op} emit failed (non-blocking)`, {
      leadId: input.leadId,
      error: e instanceof Error ? e.message : String(e),
      timestamp: new Date().toISOString(),
    });
  }
}

export async function bulkAssignLeads(leadIds: string[], assignedTo: string): Promise<ActionResult<null>> {
  const op = '[bulkAssignLeads]';
  console.log(`${op} Starting for ${leadIds.length} leads`);

  if (leadIds.length === 0) return err('No leads selected');
  if (!assignedTo) return err('No assignee selected');

  const supabase = await createClient();
  const { error } = await supabase
    .from('leads')
    .update({ assigned_to: assignedTo, updated_at: new Date().toISOString() })
    .in('id', leadIds);

  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message });
    return err(error.message, error.code);
  }

  revalidatePath('/sales');
  revalidatePath('/leads');
  return ok(null);
}

export async function bulkChangeLeadStatus(
  leadIds: string[],
  status: LeadStatus,
): Promise<ActionResult<{ updatedCount: number; partial: boolean; message?: string }>> {
  const op = '[bulkChangeLeadStatus]';
  console.log(`${op} Starting for ${leadIds.length} leads → ${status}`);

  if (leadIds.length === 0) return err('No leads selected');

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('leads')
    .update({
      status,
      status_updated_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .in('id', leadIds)
    .select('id');

  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message });
    return err(error.message, error.code);
  }

  const updatedCount = data?.length ?? 0;
  revalidateTag('lead-stage-counts');
  revalidatePath('/sales');
  revalidatePath('/leads');

  // Fire-and-forget per-lead emits for n8n. Don't block the bulk update.
  for (const row of data ?? []) {
    void notifyLeadStageChanged({ leadId: row.id, newStatus: status });
  }

  if (updatedCount < leadIds.length) {
    console.warn(`${op} Partial update: ${updatedCount} of ${leadIds.length} leads updated`, { timestamp: new Date().toISOString() });
    return ok({
      updatedCount,
      partial: true,
      message: `Updated ${updatedCount} of ${leadIds.length} leads — check permissions for the rest`,
    });
  }

  return ok({ updatedCount, partial: false });
}

export async function bulkDeleteLeads(leadIds: string[]): Promise<ActionResult<null>> {
  const op = '[bulkDeleteLeads]';
  console.log(`${op} Starting for ${leadIds.length} leads`);

  if (leadIds.length === 0) return err('No leads selected');

  const supabase = await createClient();
  const { error } = await supabase
    .from('leads')
    .update({ deleted_at: new Date().toISOString(), updated_at: new Date().toISOString() })
    .in('id', leadIds);

  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message });
    return err(error.message, error.code);
  }

  revalidatePath('/sales');
  revalidatePath('/leads');
  return ok(null);
}

export async function mergeLeads(
  primaryId: string,
  secondaryId: string
): Promise<ActionResult<null>> {
  const op = '[mergeLeads]';
  console.log(`${op} Merging ${secondaryId} into ${primaryId}`);

  if (!primaryId || !secondaryId) return err('Both lead IDs required');
  if (primaryId === secondaryId) return err('Cannot merge a lead with itself');

  const supabase = await createClient();

  const [primaryResult, secondaryResult] = await Promise.all([
    supabase.from('leads').select('*').eq('id', primaryId).single(),
    supabase.from('leads').select('*').eq('id', secondaryId).single(),
  ]);

  if (primaryResult.error || !primaryResult.data) {
    return err(`Primary lead not found: ${primaryResult.error?.message}`);
  }
  if (secondaryResult.error || !secondaryResult.data) {
    return err(`Secondary lead not found: ${secondaryResult.error?.message}`);
  }

  const primary = primaryResult.data;
  const secondary = secondaryResult.data;

  const updates: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (!primary.email && secondary.email) updates.email = secondary.email;
  if (!primary.address_line1 && secondary.address_line1) updates.address_line1 = secondary.address_line1;
  if (!primary.address_line2 && secondary.address_line2) updates.address_line2 = secondary.address_line2;
  if (!primary.state && secondary.state) updates.state = secondary.state;
  if (!primary.pincode && secondary.pincode) updates.pincode = secondary.pincode;
  if (!primary.estimated_size_kwp && secondary.estimated_size_kwp) updates.estimated_size_kwp = secondary.estimated_size_kwp;
  if (!primary.system_type && secondary.system_type) updates.system_type = secondary.system_type;

  if (Object.keys(updates).length > 1) {
    const { error: updateError } = await supabase
      .from('leads')
      .update(updates)
      .eq('id', primaryId);
    if (updateError) {
      console.error(`${op} Update primary failed:`, { code: updateError.code, message: updateError.message });
      return err(`Failed to update primary lead: ${updateError.message}`, updateError.code);
    }
  }

  const { error: activityError } = await supabase
    .from('lead_activities')
    .update({ lead_id: primaryId })
    .eq('lead_id', secondaryId);

  if (activityError) {
    console.error(`${op} Transfer activities failed:`, { code: activityError.code, message: activityError.message });
    return err(`Failed to transfer activities: ${activityError.message}`, activityError.code);
  }

  const { error: proposalError } = await supabase
    .from('proposals')
    .update({ lead_id: primaryId })
    .eq('lead_id', secondaryId);

  if (proposalError) {
    console.error(`${op} Transfer proposals failed:`, { code: proposalError.code, message: proposalError.message });
    return err(`Failed to transfer proposals: ${proposalError.message}`, proposalError.code);
  }

  const { error: deleteError } = await supabase
    .from('leads')
    .update({
      deleted_at: new Date().toISOString(),
      notes: `${secondary.notes ? secondary.notes + '\n' : ''}[Merged into ${primary.customer_name} on ${new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })}]`,
      updated_at: new Date().toISOString(),
    })
    .eq('id', secondaryId);

  if (deleteError) {
    console.error(`${op} Delete secondary failed:`, { code: deleteError.code, message: deleteError.message });
    return err(`Failed to delete secondary lead: ${deleteError.message}`, deleteError.code);
  }

  revalidatePath('/leads');
  return ok(null);
}

/**
 * Update the linked company and project name on a lead.
 *
 * Uses the silent-RLS zero-rows guard: Supabase returns success on
 * RLS-blocked UPDATEs, so we `.select('id')` and treat an empty result
 * as "Update blocked" (see renameLead for the same pattern).
 */
export async function updateLeadCompanyProject(
  leadId: string,
  input: { companyId: string | null; projectName: string | null },
): Promise<ActionResult<void>> {
  const op = '[updateLeadCompanyProject]';
  try {
    if (!leadId) return err('Missing lead ID');

    const trimmedProjectName = input.projectName?.trim() || null;

    const supabase = await createClient();

    const { data: updatedRows, error } = await supabase
      .from('leads')
      .update({
        company_id: input.companyId,
        project_name: trimmedProjectName,
        updated_at: new Date().toISOString(),
      })
      .eq('id', leadId)
      .select('id');

    if (error) {
      console.error(`${op} Failed`, {
        code: error.code,
        message: error.message,
        leadId,
        timestamp: new Date().toISOString(),
      });
      return err(error.message, error.code);
    }

    if (!updatedRows || updatedRows.length === 0) {
      console.error(`${op} 0 rows affected — RLS blocked or lead missing`, {
        leadId,
        timestamp: new Date().toISOString(),
      });
      return err('Update blocked — permission denied or row missing', 'NO_ROWS_AFFECTED');
    }

    revalidatePath(`/sales/${leadId}`);
    revalidatePath(`/leads/${leadId}`);
    revalidatePath('/sales');
    revalidatePath('/leads');
    return ok(undefined);
  } catch (e) {
    console.error(`${op} threw`, {
      error: e instanceof Error ? e.message : String(e),
      leadId,
      timestamp: new Date().toISOString(),
    });
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

export async function archiveLead(leadId: string): Promise<ActionResult<null>> {
  const op = '[archiveLead]';
  console.log(`${op} Starting for: ${leadId}`);
  const supabase = await createClient();
  const { error } = await supabase
    .from('leads')
    .update({ is_archived: true, updated_at: new Date().toISOString() })
    .eq('id', leadId);
  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message });
    return err(error.message, error.code);
  }
  revalidatePath('/leads');
  return ok(null);
}

export async function unarchiveLead(leadId: string): Promise<ActionResult<null>> {
  const op = '[unarchiveLead]';
  console.log(`${op} Starting for: ${leadId}`);
  const supabase = await createClient();
  const { error } = await supabase
    .from('leads')
    .update({ is_archived: false, updated_at: new Date().toISOString() })
    .eq('id', leadId);
  if (error) {
    console.error(`${op} Failed:`, { code: error.code, message: error.message });
    return err(error.message, error.code);
  }
  revalidatePath('/leads');
  return ok(null);
}

/**
 * Toggle the proposal-gate bypass flag on a lead.
 * Restricted to founder + marketing_manager.
 * When bypass=true the DB trigger fn_block_lead_won_without_proposal will
 * allow Won without a proposal (historical cleanup only).
 */
export async function toggleProposalGateBypass(
  leadId: string,
  bypass: boolean,
): Promise<ActionResult<null>> {
  const op = '[toggleProposalGateBypass]';
  try {
    if (!leadId) return err('Missing leadId');

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return err('Not authenticated');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle();
    if (!profile) return err('Profile not found');
    if (profile.role !== 'founder' && profile.role !== 'marketing_manager') {
      return err('Only a founder or marketing_manager can toggle the proposal gate bypass');
    }

    const { error } = await supabase
      .from('leads')
      .update({ proposal_gate_bypassed: bypass, updated_at: new Date().toISOString() })
      .eq('id', leadId);

    if (error) {
      console.error(`${op} Failed`, { leadId, bypass, error, timestamp: new Date().toISOString() });
      return err(error.message, error.code);
    }

    console.log(`${op} Lead ${leadId} proposal_gate_bypassed set to ${bypass}`);
    revalidatePath(`/sales/${leadId}`);
    return ok(null);
  } catch (e) {
    console.error(`${op} threw`, e);
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

export interface UpdateLeadDetailsInput {
  phone: string;
  alternate_phone: string | null;
  email: string | null;
  city: string;
  state: string;
  address_line1: string | null;
  map_link: string | null;
  shipping_address: string | null;
  billing_address: string | null;
  segment: CustomerSegment;
  estimated_size_kwp: number | null;
  system_type: SystemType | null;
  system_category: string | null;
  mounting_type: string | null;
}

/**
 * Save the "Edit Details" slide-over on a lead (contact + system fields).
 * Same RLS + zero-rows guard as renameLead.
 */
export async function updateLeadDetails(
  leadId: string,
  input: UpdateLeadDetailsInput,
): Promise<ActionResult<void>> {
  const op = '[updateLeadDetails]';
  try {
    if (!leadId) return err('Missing lead ID');
    const phone = input.phone.trim();
    if (!phone) return err('Mobile number is required');
    const city = input.city.trim();
    if (!city) return err('City is required');
    if (input.system_category && !isSystemCategory(input.system_category)) return err('Invalid system category');
    if (input.mounting_type && !isMountingType(input.mounting_type)) return err('Invalid mounting type');
    if (input.estimated_size_kwp != null && (!Number.isFinite(input.estimated_size_kwp) || input.estimated_size_kwp < 0)) {
      return err('System size must be a positive number');
    }
    const clean = (v: string | null) => (v?.trim() ? v.trim() : null);

    const supabase = await createClient();
    const { data: updatedRows, error } = await supabase
      .from('leads')
      .update({
        phone,
        alternate_phone: clean(input.alternate_phone),
        email: clean(input.email),
        city,
        state: input.state.trim() || 'Tamil Nadu',
        address_line1: clean(input.address_line1),
        map_link: clean(input.map_link),
        shipping_address: clean(input.shipping_address),
        billing_address: clean(input.billing_address),
        segment: input.segment,
        estimated_size_kwp: input.estimated_size_kwp,
        system_type: input.system_type,
        system_category: input.system_category || null,
        mounting_type: input.mounting_type || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', leadId)
      .select('id');

    if (error) {
      console.error(`${op} Failed`, { code: error.code, message: error.message, leadId, timestamp: new Date().toISOString() });
      return err(error.message, error.code);
    }
    if (!updatedRows || updatedRows.length === 0) {
      console.error(`${op} 0 rows affected — RLS blocked or lead missing`, { leadId, timestamp: new Date().toISOString() });
      return err('Update blocked — permission denied or lead missing', 'NO_ROWS_AFFECTED');
    }

    revalidatePath(`/sales/${leadId}`);
    revalidatePath(`/leads/${leadId}`);
    revalidatePath('/sales');
    return ok(undefined);
  } catch (e) {
    console.error(`${op} threw`, { error: e instanceof Error ? e.message : String(e), leadId, timestamp: new Date().toISOString() });
    return err(e instanceof Error ? e.message : 'Unknown error');
  }
}

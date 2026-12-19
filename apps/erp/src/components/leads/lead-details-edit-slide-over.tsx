'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Pencil } from 'lucide-react';
import { Button, Input, Label, Select } from '@repo/ui';
import type { Database } from '@repo/types/database';
import { SlideOver } from '@/components/leads/slide-over';
import { updateLeadDetails } from '@/lib/leads-actions';
import { MOUNTING_TYPE_OPTIONS, SYSTEM_CATEGORY_OPTIONS } from '@/lib/lead-field-constants';

type CustomerSegment = Database['public']['Enums']['customer_segment'];
type SystemType = Database['public']['Enums']['system_type'];

export interface LeadDetailsEditValues {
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

type FormState = Record<keyof LeadDetailsEditValues, string>;

function toForm(v: LeadDetailsEditValues): FormState {
  return {
    phone: v.phone ?? '',
    alternate_phone: v.alternate_phone ?? '',
    email: v.email ?? '',
    city: v.city ?? '',
    state: v.state ?? '',
    address_line1: v.address_line1 ?? '',
    map_link: v.map_link ?? '',
    shipping_address: v.shipping_address ?? '',
    billing_address: v.billing_address ?? '',
    segment: v.segment,
    estimated_size_kwp: v.estimated_size_kwp == null ? '' : String(v.estimated_size_kwp),
    system_type: v.system_type ?? '',
    system_category: v.system_category ?? '',
    mounting_type: v.mounting_type ?? '',
  };
}

/** "Edit Details" button + slide-over form for a lead's contact and system fields. */
export function LeadDetailsEditSlideOver({ leadId, leadLabel, values }: { leadId: string; leadLabel: string; values: LeadDetailsEditValues }) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState<FormState>(() => toForm(values));
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  function openSheet() {
    setForm(toForm(values));
    setError(null);
    setOpen(true);
  }

  function set<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (error) setError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const size = form.estimated_size_kwp.trim() ? Number(form.estimated_size_kwp) : null;
    startTransition(async () => {
      const res = await updateLeadDetails(leadId, {
        phone: form.phone,
        alternate_phone: form.alternate_phone,
        email: form.email,
        city: form.city,
        state: form.state,
        address_line1: form.address_line1,
        map_link: form.map_link,
        shipping_address: form.shipping_address,
        billing_address: form.billing_address,
        segment: form.segment as CustomerSegment,
        estimated_size_kwp: size,
        system_type: (form.system_type || null) as SystemType | null,
        system_category: form.system_category || null,
        mounting_type: form.mounting_type || null,
      });
      if (!res.success) {
        setError(res.error ?? 'Could not save');
        return;
      }
      setOpen(false);
      router.refresh();
    });
  }

  const field = (id: keyof FormState, label: string, props: React.ComponentProps<typeof Input> = {}) => (
    <div className="space-y-1">
      <Label htmlFor={`edit-${id}`} className="text-xs text-n-600">{label}</Label>
      <Input id={`edit-${id}`} value={form[id]} onChange={(e) => set(id, e.target.value)} className="h-9 text-sm" {...props} />
    </div>
  );

  return (
    <>
      <Button size="sm" variant="outline" onClick={openSheet}>
        <Pencil className="mr-1 h-3.5 w-3.5" aria-hidden />
        Edit Details
      </Button>
      <SlideOver open={open} onOpenChange={setOpen} eyebrow="Edit lead" title="Edit Contact & Lead Details" description={leadLabel}>
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
          )}
          <fieldset className="space-y-3">
            <legend className="mb-1 text-sm font-semibold text-n-900">Contact Info</legend>
            <div className="grid grid-cols-2 gap-3">
              {field('phone', 'Mobile No *', { required: true, inputMode: 'tel' })}
              {field('alternate_phone', 'Alternative Mobile No', { inputMode: 'tel' })}
            </div>
            {field('email', 'Email id', { type: 'email' })}
            {field('address_line1', 'Site Location')}
            {field('map_link', 'Google Map link', { type: 'url', placeholder: 'https://maps.google.com/…' })}
            {field('shipping_address', 'Shipping Address')}
            {field('billing_address', 'Billing Address')}
            <div className="grid grid-cols-2 gap-3">
              {field('city', 'City *', { required: true })}
              {field('state', 'State')}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="mb-1 text-sm font-semibold text-n-900">Lead Details</legend>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="edit-segment" className="text-xs text-n-600">Segment</Label>
                <Select id="edit-segment" value={form.segment} onChange={(e) => set('segment', e.target.value)} className="h-9 text-sm">
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                </Select>
              </div>
              {field('estimated_size_kwp', 'System Size (kWp)', { type: 'number', step: '0.1', min: '0' })}
              <div className="space-y-1">
                <Label htmlFor="edit-system_category" className="text-xs text-n-600">System Category</Label>
                <Select id="edit-system_category" value={form.system_category} onChange={(e) => set('system_category', e.target.value)} className="h-9 text-sm">
                  <option value="">—</option>
                  {SYSTEM_CATEGORY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </Select>
              </div>
              <div className="space-y-1">
                <Label htmlFor="edit-system_type" className="text-xs text-n-600">Type of System</Label>
                <Select id="edit-system_type" value={form.system_type} onChange={(e) => set('system_type', e.target.value)} className="h-9 text-sm">
                  <option value="">—</option>
                  <option value="on_grid">On Grid</option>
                  <option value="off_grid">Off Grid</option>
                  <option value="hybrid">Hybrid</option>
                </Select>
              </div>
              <div className="col-span-2 space-y-1">
                <Label htmlFor="edit-mounting_type" className="text-xs text-n-600">Type of Mountings</Label>
                <Select id="edit-mounting_type" value={form.mounting_type} onChange={(e) => set('mounting_type', e.target.value)} className="h-9 text-sm">
                  <option value="">—</option>
                  {MOUNTING_TYPE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </Select>
              </div>
            </div>
          </fieldset>

          <div className="flex justify-end gap-2 border-t border-n-200 pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={isPending}>Cancel</Button>
            <Button type="submit" disabled={isPending}>{isPending ? 'Saving…' : 'Save'}</Button>
          </div>
        </form>
      </SlideOver>
    </>
  );
}

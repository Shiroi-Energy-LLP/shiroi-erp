'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  Button,
  Input,
} from '@repo/ui';
import { Phone, Mail, ExternalLink, Link2, UserRound } from 'lucide-react';
import { FormSection, FORM_GRID } from './form-section';
import { EditableField } from './editable-field';
import {
  searchContactsLite,
  updateProjectField,
} from '@/lib/project-detail-actions';

interface CustomerInfoBoxProps {
  projectId: string;
  project: {
    customer_name: string;
    customer_email: string | null;
    customer_phone: string;
    primary_contact_id: string | null;
    site_address_line1: string;
    site_address_line2: string | null;
    site_city: string;
    site_state: string;
    site_pincode: string | null;
    billing_address: string | null;
    location_map_link: string | null;
  };
  primaryContact: {
    id: string;
    name: string;
    phone: string | null;
    email: string | null;
  } | null;
}

export function CustomerInfoBox({ projectId, project, primaryContact }: CustomerInfoBoxProps) {
  const router = useRouter();
  const [pickerOpen, setPickerOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [results, setResults] = React.useState<
    { id: string; name: string; phone: string | null; email: string | null }[]
  >([]);
  const [searching, setSearching] = React.useState(false);
  const [linking, setLinking] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Debounced search
  React.useEffect(() => {
    if (!pickerOpen) return;
    const t = setTimeout(async () => {
      setSearching(true);
      const res = await searchContactsLite(query);
      setResults(res);
      setSearching(false);
    }, 250);
    return () => clearTimeout(t);
  }, [query, pickerOpen]);

  async function linkContact(contact: { id: string; name: string; phone: string | null; email: string | null }) {
    setLinking(true);
    setError(null);

    // Update three fields — primary_contact_id is the source of truth, but we
    // also mirror name/phone/email into the denormalized project columns so
    // that list pages and old code paths still see the right customer.
    const updates = [
      updateProjectField({ projectId, field: 'primary_contact_id', value: contact.id }),
      updateProjectField({ projectId, field: 'customer_name', value: contact.name }),
      ...(contact.phone
        ? [updateProjectField({ projectId, field: 'customer_phone', value: contact.phone })]
        : []),
      ...(contact.email
        ? [updateProjectField({ projectId, field: 'customer_email', value: contact.email })]
        : []),
    ];

    const results = await Promise.all(updates);
    setLinking(false);
    const failure = results.find((r) => !r.success);
    if (failure) {
      setError(failure.error ?? 'Failed to link contact');
      return;
    }
    setPickerOpen(false);
    router.refresh();
  }

  const displayContactName = primaryContact?.name ?? project.customer_name;
  const displayPhone = primaryContact?.phone ?? project.customer_phone;
  const displayEmail = primaryContact?.email ?? project.customer_email;

  return (
    <>
      <FormSection
        icon={UserRound}
        title="Customer Information"
        aside={
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-shiroi-green/40 px-2.5 py-0.5 text-[11px] font-medium text-shiroi-green hover:bg-shiroi-green/5"
          >
            <Link2 className="h-3 w-3" /> Link contact
          </button>
        }
      >
        <div className={FORM_GRID}>
          <StaticField
            label="Contact Name"
            value={displayContactName}
            hint={primaryContact ? 'From contacts' : undefined}
          />
          <StaticField label="Phone" value={displayPhone} mono />
          <StaticField label="Email" value={displayEmail} />
          <EditableField boxed projectId={projectId} field="site_address_line1" label="Site Address" value={project.site_address_line1} placeholder="Address line 1" />
          <EditableField boxed projectId={projectId} field="site_address_line2" label="Address line 2" value={project.site_address_line2} />
          <EditableField boxed projectId={projectId} field="site_city" label="City" value={project.site_city} />
          <EditableField boxed projectId={projectId} field="site_state" label="State" value={project.site_state} />
          <EditableField boxed projectId={projectId} field="site_pincode" label="Pincode" value={project.site_pincode} />
          <div className="col-span-2">
            <EditableField
              boxed
              projectId={projectId}
              field="billing_address"
              label="Billing Address (if different)"
              value={project.billing_address}
              type="textarea"
              placeholder="Leave empty to use site address"
            />
          </div>
          <div className="col-span-2">
            <EditableField
              boxed
              projectId={projectId}
              field="location_map_link"
              label="Location (Google Maps link)"
              value={project.location_map_link}
              type="url"
              placeholder="Paste a Google Maps link"
              render={(v) => {
                if (!v) return <span className="text-n-400">Paste a Google Maps link</span>;
                return (
                  <a
                    href={String(v)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-shiroi-green hover:underline"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Open in Maps <ExternalLink className="h-3 w-3" />
                  </a>
                );
              }}
            />
          </div>
        </div>
      </FormSection>

      {/* Contact picker dialog */}
      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Link Customer Contact</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, phone, or email…"
              autoFocus
            />
            <div className="max-h-80 overflow-y-auto border border-n-200 rounded">
              {searching ? (
                <div className="p-4 text-sm text-n-500 text-center">Searching…</div>
              ) : results.length === 0 ? (
                <div className="p-4 text-sm text-n-500 text-center">
                  {query ? 'No contacts found' : 'Start typing to search contacts'}
                </div>
              ) : (
                results.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={linking}
                    onClick={() => linkContact(c)}
                    className="w-full text-left p-3 border-b border-n-100 last:border-b-0 hover:bg-n-50 disabled:opacity-50"
                  >
                    <div className="font-medium text-sm text-n-900">{c.name}</div>
                    <div className="text-xs text-n-500 flex items-center gap-3 mt-0.5">
                      {c.phone && (
                        <span className="font-mono flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {c.phone}
                        </span>
                      )}
                      {c.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" /> {c.email}
                        </span>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
            {error && (
              <div className="text-xs text-red-600 bg-red-50 px-2 py-1.5 rounded border border-red-200">
                {error}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPickerOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Read-only boxed value (contact fields come from the contacts DB). */
function StaticField({
  label,
  value,
  hint,
  mono,
}: {
  label: string;
  value: string | null | undefined;
  hint?: string;
  mono?: boolean;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-medium text-n-600">
        <span>{label}</span>
        {hint && <span className="font-normal text-n-400">{hint}</span>}
      </div>
      <div
        className={`flex min-h-8 items-center rounded-md border border-n-200 bg-n-050 px-2.5 py-1 text-[13px] text-n-900 ${mono ? 'font-mono' : ''}`}
      >
        <span className="truncate">{value || <span className="text-n-400">—</span>}</span>
      </div>
    </div>
  );
}

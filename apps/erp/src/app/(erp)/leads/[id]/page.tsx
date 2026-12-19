import { notFound } from 'next/navigation';
import { getLead } from '@/lib/leads-queries';
import { getEntityContacts, getCompanyOptions } from '@/lib/contacts-queries';
import { listChannelPartnersForPicker, getPartner } from '@/lib/partners-queries';
import { EntityContactsCard } from '@/components/contacts/entity-contacts-card';
import { ReferrerChangeDialog } from '@/components/leads/referrer-change-dialog';
import { CompanyProjectEditor } from '@/components/leads/company-project-editor';
import { LeadDetailsEditSlideOver } from '@/components/leads/lead-details-edit-slide-over';
import { MOUNTING_TYPE_OPTIONS, SYSTEM_CATEGORY_OPTIONS, optionLabel } from '@/lib/lead-field-constants';
import { formatDate, toIST } from '@repo/ui/formatters';
import { Card, CardHeader, CardTitle, CardContent } from '@repo/ui';

interface LeadDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function LeadDetailsTab({ params }: LeadDetailPageProps) {
  const { id } = await params;
  const [lead, entityContacts, companies] = await Promise.all([
    getLead(id),
    getEntityContacts('lead', id),
    getCompanyOptions(),
  ]);

  if (!lead) {
    notFound();
  }

  // Fetch partner info and partner list in parallel (only after we know lead exists)
  const [currentPartner, partners] = await Promise.all([
    lead.channel_partner_id ? getPartner(lead.channel_partner_id) : Promise.resolve(null),
    listChannelPartnersForPicker(),
  ]);

  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Main content */}
      <div className="col-span-2 space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
            <CardTitle className="text-base">Lead Details</CardTitle>
            <LeadDetailsEditSlideOver
              leadId={id}
              leadLabel={[lead.customer_name, lead.project_name].filter(Boolean).join(' — ')}
              values={{
                phone: lead.phone,
                alternate_phone: lead.alternate_phone ?? null,
                email: lead.email,
                city: lead.city,
                state: lead.state,
                address_line1: lead.address_line1,
                map_link: lead.map_link,
                shipping_address: lead.shipping_address ?? null,
                billing_address: lead.billing_address ?? null,
                segment: lead.segment,
                estimated_size_kwp: lead.estimated_size_kwp,
                system_type: lead.system_type,
                system_category: lead.system_category ?? null,
                mounting_type: lead.mounting_type ?? null,
              }}
            />
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Segment" value={lead.segment} capitalize />
            <InfoRow label="Source" value={lead.source?.replace(/_/g, ' ')} capitalize />
            {/* Referrer row — shows current partner name + "Change" button
                that opens the ReferrerChangeDialog. Internal partners get a
                "[MGMT REF]" prefix to match the picker pattern elsewhere. */}
            <div className="flex items-center justify-between text-sm gap-3">
              <span className="text-n-500 shrink-0">Referrer</span>
              <div className="flex items-center gap-2">
                <span className="text-n-900">
                  {currentPartner
                    ? `${currentPartner.is_internal ? '[MGMT REF] ' : ''}${currentPartner.partner_name}`
                    : <span className="text-n-400">—</span>}
                </span>
                <ReferrerChangeDialog
                  leadId={id}
                  currentPartnerId={lead.channel_partner_id}
                  partners={partners}
                />
              </div>
            </div>
            {lead.system_type && (
              <InfoRow label="System Type" value={lead.system_type.replace(/_/g, ' ')} capitalize />
            )}
            {lead.estimated_size_kwp && (
              <InfoRow label="Est. Size" value={`${lead.estimated_size_kwp} kWp`} />
            )}
            <InfoRow label="System Category" value={optionLabel(SYSTEM_CATEGORY_OPTIONS, lead.system_category)} />
            <InfoRow label="Type of Mountings" value={optionLabel(MOUNTING_TYPE_OPTIONS, lead.mounting_type)} />
            <InfoRow label="Expected Close" value={lead.expected_close_date ? formatDate(lead.expected_close_date) : null} />
            {lead.closed_date && (
              <InfoRow label="Closed On" value={formatDate(lead.closed_date)} />
            )}
            <InfoRow label="Probability" value={lead.close_probability != null && lead.close_probability > 0 ? `${lead.close_probability}%` : null} />
            {lead.next_followup_date && (
              <InfoRow label="Next Follow-up" value={formatDate(lead.next_followup_date)} />
            )}
            {lead.last_contacted_at && (
              <InfoRow label="Last Contacted" value={toIST(lead.last_contacted_at)} />
            )}
          </CardContent>
        </Card>

        {lead.notes && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-n-700 whitespace-pre-wrap">{lead.notes}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contact Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <InfoRow label="Phone" value={lead.phone} mono />
            <InfoRow label="Alt. Mobile" value={lead.alternate_phone} mono />
            <InfoRow label="Email" value={lead.email} />
            <InfoRow label="City" value={lead.city} />
            <InfoRow label="State" value={lead.state} />
            {lead.pincode && <InfoRow label="Pincode" value={lead.pincode} />}
            {lead.address_line1 && <InfoRow label="Address" value={lead.address_line1} />}
            <InfoRow label="Shipping" value={lead.shipping_address} />
            <InfoRow label="Billing" value={lead.billing_address} />
            {lead.map_link && (
              <div className="flex justify-between text-sm">
                <span className="text-n-500">Site location</span>
                <a
                  href={lead.map_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-p-600 hover:underline font-medium"
                >
                  View on map ↗
                </a>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Company &amp; Project</CardTitle>
          </CardHeader>
          <CardContent>
            <CompanyProjectEditor
              entityType="lead"
              entityId={lead.id}
              companyId={lead.company_id ?? null}
              projectName={lead.project_name ?? null}
              companies={companies}
            />
          </CardContent>
        </Card>

        <EntityContactsCard entityType="lead" entityId={id} contacts={entityContacts} />
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  mono,
  capitalize: cap,
}: {
  label: string;
  value: string | null | undefined;
  mono?: boolean;
  capitalize?: boolean;
}) {
  if (!value) return null;
  return (
    <div className="flex justify-between text-sm">
      <span className="text-n-500">{label}</span>
      <span className={`text-n-900 ${mono ? 'font-mono' : ''} ${cap ? 'capitalize' : ''}`}>
        {value}
      </span>
    </div>
  );
}

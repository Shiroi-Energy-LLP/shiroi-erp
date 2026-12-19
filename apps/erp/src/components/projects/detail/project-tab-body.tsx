import { Suspense } from 'react';
import { getProject, getProjectPrimaryContact, getProjectLeadId } from '@/lib/projects-queries';
import { getCompanyOptions } from '@/lib/contacts-queries';
import { CompanyProjectEditor } from '@/components/leads/company-project-editor';
import { Card, CardHeader, CardTitle, CardContent } from '@repo/ui';
import {
  getCurrentUserRoleForProject,
  getActiveEmployeesLite,
  getProjectFinancials,
} from '@/lib/project-detail-actions';
import { RequestSiteDesignButton } from '@/components/projects/request-site-design-button';
import { FinancialBox } from '@/components/projects/detail/financial-box';
import { SystemConfigBox } from '@/components/projects/detail/system-config-box';
import { CustomerInfoBox } from '@/components/projects/detail/customer-info-box';
import { TimelineTeamBox } from '@/components/projects/detail/timeline-team-box';
import { DocumentsTab } from '@/components/projects/detail/documents-tab';
import { StepSurvey } from '@/components/projects/stepper-steps/step-survey';
import { StepBom } from '@/components/projects/stepper-steps/step-bom';
import { StepBoq } from '@/components/projects/stepper-steps/step-boq';
import { StepDelivery } from '@/components/projects/stepper-steps/step-delivery';
import { StepExecution } from '@/components/projects/stepper-steps/step-execution';
import { StepQc } from '@/components/projects/stepper-steps/step-qc';
import { StepLiaison } from '@/components/projects/stepper-steps/step-liaison';
import { StepCommissioning } from '@/components/projects/stepper-steps/step-commissioning';
import { StepAmc } from '@/components/projects/stepper-steps/step-amc';
import { StepActuals } from '@/components/projects/stepper-steps/step-actuals';
import { ProjectInvoicesPanel } from '@/components/projects/detail/project-invoices-panel';
// C8 — Materials / cut-length
import { CutLengthTab } from '@/components/projects/cut-length/cut-length-tab';
// S15 — B3 plant performance anomaly alerts
import { PerformanceTab } from '@/components/projects/performance/performance-tab';
import { getCutRecordsForProject, getProjectCableSummary } from '@/lib/inventory-queries';
// Progress tab — milestone-weighted completion (mig 173) + milestone photos
import { MilestoneProgressPanel } from '@/components/projects/completion/milestone-progress-panel';
import { MilestonePhotosPanel } from '@/components/projects/completion/milestone-photos-panel';
// C12 — DC Certificates
import { DcCertificatesPanel } from '@/components/projects/certificates/dc-certificates-panel';
import { getDcCertificatesForProject } from '@/lib/dc-certificate-queries';
// S5 — F7 BOQ variance narrative
import { BoqVarianceCard } from '@/components/projects/detail/boq-variance-card';
import { DeleteProjectCard } from '@/components/projects/detail/delete-project-card';

function StepLoadingFallback() {
  return (
    <div className="space-y-4">
      <div className="h-6 w-48 bg-n-150 rounded animate-pulse" />
      <div className="h-32 bg-n-150 rounded-lg animate-pulse" />
    </div>
  );
}

/**
 * Body of the project detail view for one tab (Details or any step / extra
 * view). Shared by the full page (/projects/[id]) and the Projects-list side
 * panel (/projects?open=<id>&ptab=<tab>).
 */
export async function ProjectTabBody({
  projectId: id,
  tab,
  variant = 'page',
}: {
  projectId: string;
  tab?: string | null;
  /** 'workspace' = inside the Projects-list workspace, whose rail already shows the Financial card on xl+. */
  variant?: 'page' | 'workspace';
}) {
  const activeTab = tab || 'details';
  const isWorkspace = variant === 'workspace';

  // Non-details tabs — skip the heavy details fetch
  if (activeTab !== 'details') {
    return (
      <Suspense fallback={<StepLoadingFallback />}>
        <TabContent projectId={id} tab={activeTab} />
      </Suspense>
    );
  }

  // Details tab — fetch everything the new boxes need in parallel
  const [project, viewerRole, employees, financials, companies] = await Promise.all([
    getProject(id),
    getCurrentUserRoleForProject(),
    getActiveEmployeesLite(),
    getProjectFinancials(id),
    getCompanyOptions(),
  ]);

  if (!project) {
    return <p className="text-sm text-n-500">Project not found, or you do not have access to it.</p>;
  }

  // Resolve the primary contact (if the project has one linked) so the
  // Customer Information box can show "from contacts DB" details instead
  // of the denormalized project columns.
  const primaryContact = await getProjectPrimaryContact((project as any).primary_contact_id ?? null);

  return (
    <div className={isWorkspace ? 'space-y-4' : 'space-y-6'}>
      {/* Site design request button — visible in project header area */}
      <div className="flex justify-end">
        <RequestSiteDesignButton
          projectId={id}
          needsSiteDesign={(project as any).needs_site_design === true}
          viewerRole={viewerRole}
        />
      </div>

    <div className={isWorkspace ? 'space-y-4' : 'grid grid-cols-3 gap-6'}>
      {/* Left / middle — editable boxes */}
      <div className={isWorkspace ? 'space-y-4' : 'col-span-2 space-y-6'}>
        <SystemConfigBox
          projectId={id}
          project={{
            system_size_kwp: (project as any).system_size_kwp ?? 0,
            system_type: (project as any).system_type ?? 'on_grid',
            structure_type: (project as any).structure_type ?? null,
            panel_brand: (project as any).panel_brand ?? null,
            panel_model: (project as any).panel_model ?? null,
            panel_count: (project as any).panel_count ?? 0,
            panel_wattage: (project as any).panel_wattage ?? null,
            inverter_brand: (project as any).inverter_brand ?? null,
            inverter_model: (project as any).inverter_model ?? null,
            inverter_capacity_kw: (project as any).inverter_capacity_kw ?? null,
            battery_brand: (project as any).battery_brand ?? null,
            battery_capacity_kwh: (project as any).battery_capacity_kwh ?? null,
            cable_brand: (project as any).cable_brand ?? null,
            cable_model: (project as any).cable_model ?? null,
            scope_la: (project as any).scope_la ?? null,
            scope_civil: (project as any).scope_civil ?? null,
            scope_meter: (project as any).scope_meter ?? null,
            notes: (project as any).notes ?? null,
            ceig_scope: (project as any).ceig_scope ?? 'shiroi',
          }}
        />

        <CustomerInfoBox
          projectId={id}
          project={{
            customer_name: (project as any).customer_name ?? '',
            customer_email: (project as any).customer_email ?? null,
            customer_phone: (project as any).customer_phone ?? '',
            primary_contact_id: (project as any).primary_contact_id ?? null,
            site_address_line1: (project as any).site_address_line1 ?? '',
            site_address_line2: (project as any).site_address_line2 ?? null,
            site_city: (project as any).site_city ?? '',
            site_state: (project as any).site_state ?? '',
            site_pincode: (project as any).site_pincode ?? null,
            billing_address: (project as any).billing_address ?? null,
            location_map_link: (project as any).location_map_link ?? null,
          }}
          primaryContact={primaryContact}
        />

        <TimelineTeamBox
          projectId={id}
          project={{
            order_date: (project as any).order_date ?? null,
            planned_start_date: (project as any).planned_start_date ?? null,
            planned_end_date: (project as any).planned_end_date ?? null,
            actual_start_date: (project as any).actual_start_date ?? null,
            actual_end_date: (project as any).actual_end_date ?? null,
            commissioned_date: (project as any).commissioned_date ?? null,
            project_manager_id: (project as any).project_manager_id ?? null,
            site_supervisor_id: (project as any).site_supervisor_id ?? null,
          }}
          employees={employees}
        />
      </div>

      {/* Right — role-gated Financial (below the boxes, two-up, in the workspace) */}
      <div className={isWorkspace ? 'grid gap-4 lg:grid-cols-2 items-start' : 'space-y-6'}>
        <div className={isWorkspace ? 'xl:hidden' : undefined}>
        <FinancialBox
          projectId={id}
          contractedValue={financials.contractedValue}
          actualExpenses={financials.actualExpenses}
          boqTotal={financials.boqTotal}
          siteExpensesTotal={financials.siteExpensesTotal}
          marginAmount={financials.marginAmount}
          marginPct={financials.marginPct}
          viewerRole={viewerRole}
        />
        </div>
        {/* S5 — BOQ variance narrative (finance / founder / PM only) */}
        {viewerRole && ['founder', 'finance', 'project_manager'].includes(viewerRole) && (
          <BoqVarianceCard
            projectId={id}
            narrative={(project as any).boq_variance_narrative ?? null}
            narrativeAt={(project as any).boq_variance_narrative_at ?? null}
            narrativeModel={(project as any).boq_variance_narrative_model ?? null}
            viewerRole={viewerRole}
          />
        )}

        {/* Company & Project Name linkage */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Company &amp; Project</CardTitle>
          </CardHeader>
          <CardContent>
            <CompanyProjectEditor
              entityType="project"
              entityId={id}
              companyId={(project as any).company_id ?? null}
              projectName={(project as any).project_name ?? null}
              companies={companies}
            />
          </CardContent>
        </Card>

        {/* Danger zone — soft delete (PM + founder only) */}
        {viewerRole && ['founder', 'project_manager'].includes(viewerRole) && (
          <DeleteProjectCard projectId={id} projectNumber={(project as any).project_number ?? ''} />
        )}
      </div>
    </div>

    {/* Invoice panel — full-width, below the grid, for finance/founder/PM roles */}
    {viewerRole && ['founder', 'finance', 'project_manager', 'marketing_manager'].includes(viewerRole) && (
      <Suspense fallback={<div className="h-32 bg-n-100 rounded-lg animate-pulse" />}>
        <ProjectInvoicesPanel projectId={id} />
      </Suspense>
    )}
    </div>
  );
}

// ── Tab content router for non-details tabs ──

async function TabContent({ projectId, tab }: { projectId: string; tab: string }) {
  switch (tab) {
    case 'survey':
      return <StepSurvey projectId={projectId} />;
    case 'bom':
      return <StepBom projectId={projectId} />;
    case 'boq':
      return <StepBoq projectId={projectId} />;
    case 'delivery':
      return <StepDelivery projectId={projectId} />;
    case 'execution':
      return <StepExecution projectId={projectId} />;
    case 'actuals':
      return <StepActuals projectId={projectId} />;
    case 'qc':
      return <StepQc projectId={projectId} />;
    case 'liaison': {
      // Post-Marketing-revamp: liaison is owned by marketing_manager.
      // Project managers get a read-only view so they can answer client
      // questions but can't edit CEIG / DISCOM / net-meter fields.
      const viewerRole = await getCurrentUserRoleForProject();
      const liaisonReadOnly = viewerRole === 'project_manager';
      return <StepLiaison projectId={projectId} readOnly={liaisonReadOnly} />;
    }
    case 'commissioning':
      return <StepCommissioning projectId={projectId} />;
    case 'amc':
      return <StepAmc projectId={projectId} />;
    case 'documents': {
      const leadId = await getProjectLeadId(projectId);
      return <DocumentsTab projectId={projectId} leadId={leadId} />;
    }
    case 'finance':
      return <ProjectInvoicesPanel projectId={projectId} />;

    // ── C8: Materials / cut-length log ───────────────────────────────────
    case 'materials': {
      const viewerRole = await getCurrentUserRoleForProject();
      const [records, summary] = await Promise.all([
        getCutRecordsForProject(projectId),
        getProjectCableSummary(projectId),
      ]);
      const canDelete = !!viewerRole && ['founder', 'project_manager'].includes(viewerRole);
      return (
        <CutLengthTab
          projectId={projectId}
          records={records}
          summary={summary}
          canDelete={canDelete}
        />
      );
    }

    // ── Progress: milestone-weighted completion + E9 milestone photos ────
    case 'completion': {
      return (
        <div className="space-y-4">
          <MilestoneProgressPanel projectId={projectId} />
          <MilestonePhotosPanel projectId={projectId} />
        </div>
      );
    }

    // ── C12: DC certificates ─────────────────────────────────────────────
    case 'certificates': {
      const viewerRole = await getCurrentUserRoleForProject();
      const certificates = await getDcCertificatesForProject(projectId);
      return (
        <DcCertificatesPanel
          projectId={projectId}
          certificates={certificates}
          viewerRole={viewerRole}
        />
      );
    }

    // ── S15: Plant performance anomaly alerts ────────────────────────────
    case 'performance': {
      const viewerRole = await getCurrentUserRoleForProject();
      return <PerformanceTab projectId={projectId} viewerRole={viewerRole} />;
    }

    default:
      return null;
  }
}

'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { setProjectStatus } from '@/lib/project-detail-actions';
import { PROJECT_STATUS_LABELS } from '@/components/projects/project-status-badge';
import { formatINR } from '@repo/ui/formatters';
import { Building2, MapPin, Zap } from 'lucide-react';
import type { Database } from '@repo/types/database';

type ProjectStatus = Database['public']['Enums']['project_status'];

const STATUS_STYLES: Record<ProjectStatus, string> = {
  order_received: 'bg-blue-50 text-blue-700 border-blue-200',
  yet_to_start: 'bg-n-100 text-n-700 border-n-300',
  in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  holding_shiroi: 'bg-orange-50 text-orange-700 border-orange-200',
  holding_client: 'bg-red-50 text-red-700 border-red-200',
  waiting_net_metering: 'bg-purple-50 text-purple-700 border-purple-200',
  meter_client_scope: 'bg-sky-50 text-sky-700 border-sky-200',
};

const SYSTEM_TYPE_LABELS: Record<string, string> = {
  on_grid: 'On-Grid Solar',
  off_grid: 'Off-Grid Solar',
  hybrid: 'Hybrid Solar',
};

const STATE_SHORT: Record<string, string> = {
  'Tamil Nadu': 'TN',
  Karnataka: 'KA',
  Kerala: 'KL',
  'Andhra Pradesh': 'AP',
  Puducherry: 'PY',
  Telangana: 'TS',
};

const STATUS_ORDER: ProjectStatus[] = [
  'order_received',
  'yet_to_start',
  'in_progress',
  'waiting_net_metering',
  'completed',
  'holding_shiroi',
  'holding_client',
  'meter_client_scope',
];

interface ProjectHeaderProps {
  project: {
    id: string;
    project_number: string;
    customer_name: string;
    status: ProjectStatus;
    system_size_kwp: number;
    system_type: string;
    contracted_value: number;
    completion_pct: number;
    ceig_required: boolean;
    ceig_cleared: boolean;
    automation_paused: boolean;
    site_city?: string | null;
    site_state?: string | null;
  };
  /** Extra controls rendered at the far right (e.g. the Steps drawer button). */
  actions?: React.ReactNode;
  /** 'panel' = compact one-band header for the Projects-list side panel. */
  variant?: 'page' | 'panel';
}

export function ProjectHeader({ project, actions, variant = 'page' }: ProjectHeaderProps) {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as ProjectStatus;
    if (newStatus === project.status) return;

    const ok = window.confirm(
      `Change status to "${PROJECT_STATUS_LABELS[newStatus]}"?`,
    );
    if (!ok) {
      // Reset the select by forcing re-render — parent will pass old value back
      router.refresh();
      return;
    }

    setBusy(true);
    setError(null);
    const res = await setProjectStatus({ projectId: project.id, newStatus });
    setBusy(false);

    if (!res.success) {
      setError(res.error ?? 'Failed to update');
      router.refresh();
      return;
    }
    router.refresh();
  }

  const typeLabel = SYSTEM_TYPE_LABELS[project.system_type] ?? project.system_type.replace(/_/g, ' ');
  const location = [project.site_city, project.site_state ? (STATE_SHORT[project.site_state] ?? project.site_state) : null]
    .filter(Boolean)
    .join(', ');

  const statusSelect = (
    <select
      id={`project-status-${variant}`}
      aria-label="Project status"
      value={project.status}
      disabled={busy}
      onChange={handleStatusChange}
      className={`${variant === 'panel' ? 'h-8 w-[12rem] text-[13px]' : 'h-10 min-w-[11rem] text-sm'} font-semibold rounded-lg border px-3 pr-8 focus:outline-none focus:ring-2 focus:ring-shiroi-gold/30 ${STATUS_STYLES[project.status]} disabled:opacity-60`}
    >
      {STATUS_ORDER.map((s) => (
        <option key={s} value={s}>
          {PROJECT_STATUS_LABELS[s]}
        </option>
      ))}
    </select>
  );

  if (variant === 'panel') {
    // Two rows, controls on the right of each, so nothing wraps into a tall stack:
    //   row 1 — client · kWp, location ............ Full Page, close
    //   row 2 — code, type, CEIG ................... Work %, status
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-baseline gap-x-3 gap-y-0.5 flex-wrap">
            <h2 className="truncate text-lg font-bold text-n-950">
              {project.customer_name}
              <span className="font-semibold text-n-600"> · {project.system_size_kwp} kWp</span>
            </h2>
            {location && (
              <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-n-600">
                <MapPin className="h-3.5 w-3.5 text-n-500" aria-hidden />
                {location}
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-x-2 gap-y-1 flex-wrap">
            <span className="rounded-md border border-n-200 bg-n-50 px-2 py-0.5 font-mono text-xs text-n-700">
              {project.project_number}
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">
              {typeLabel}
            </span>
            {project.ceig_required && !project.ceig_cleared && (
              <span className="rounded-md border border-[#9A3412] bg-[#FFF7ED] px-2 py-0.5 text-xs font-medium text-[#9A3412]">
                CEIG Pending
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span
              title="Milestone-weighted work completion"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 text-sm font-bold text-amber-800"
            >
              <span className="text-xs font-medium text-amber-700">Work</span>
              {project.completion_pct}%
            </span>
            <div className="flex flex-col items-end">
              {statusSelect}
              {error && <span className="text-xs text-red-600">{error}</span>}
            </div>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="flex items-start justify-between gap-4 flex-wrap border-b border-n-200 pb-4">
      <div className="space-y-1.5 min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <Link href="/projects" className="text-base text-n-500 hover:text-shiroi-gold-dark">
            Projects
          </Link>
          <span className="text-n-400">/</span>
          <h1 className="text-2xl font-bold text-n-950 truncate">{project.project_number}</h1>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            {typeLabel}
          </span>
        </div>
        <div className="flex items-center gap-x-2.5 gap-y-1 flex-wrap text-sm text-n-700">
          <span className="inline-flex items-center gap-1.5 font-medium text-n-900">
            <Building2 className="h-4 w-4 text-n-500" aria-hidden />
            {project.customer_name}
          </span>
          <Dot />
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-amber-500" aria-hidden />
            {project.system_size_kwp} kWp · {project.system_type.replace(/_/g, ' ')}
          </span>
          <Dot />
          <span className="font-mono">{formatINR(project.contracted_value)}</span>
          {location && (
            <>
              <Dot />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-n-500" aria-hidden />
                {location}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4 flex-wrap justify-end">
        {project.ceig_required && !project.ceig_cleared && (
          <div className="px-2.5 py-1 bg-[#FFF7ED] border border-[#9A3412] rounded-md text-xs text-[#9A3412] font-medium">
            CEIG Pending
          </div>
        )}
        {project.automation_paused && (
          <div className="px-2.5 py-1 bg-[#FEF2F2] border border-[#991B1B] rounded-md text-xs text-[#991B1B] font-medium">
            Automation Paused
          </div>
        )}

        {/* Editable status dropdown */}
        <div className="flex flex-col items-end gap-1">
          <label htmlFor="project-status-page" className="text-xs font-semibold uppercase tracking-wider text-n-500">
            Status
          </label>
          {statusSelect}
          {error && <span className="text-xs text-red-600">{error}</span>}
        </div>

        <div className="flex items-center gap-3 border-l border-n-200 pl-4">
          {actions}
          <div>
            <div className="text-2xl font-bold leading-none text-n-950">{project.completion_pct}%</div>
            <div className="mt-1 text-xs text-n-500">Complete</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dot() {
  return <span className="text-n-300" aria-hidden>•</span>;
}

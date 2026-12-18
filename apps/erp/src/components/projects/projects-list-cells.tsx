'use client';

import * as React from 'react';
import Link from 'next/link';
import { Activity, FileText, MoreHorizontal, PanelRightOpen } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/ui';
import type { CustomCellArgs } from '@/components/data-table/data-table';
import { PROJECT_PHASES } from '@/lib/project-phases';
import { PROJECT_STATUS_PILL } from '@/components/projects/project-status-constants';

function sentenceCase(label: string): string {
  return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
}

/**
 * Projects-list cell overrides for <DataTable customCell>. Returns undefined
 * for columns it doesn't handle so the generic renderer takes over.
 */
export interface ProjectListCellOptions {
  /** Open the quick-view panel for a row. */
  onPeek?: (id: string, preview: { client: string; projectName: string | null }) => void;
}

export function renderProjectListCell(
  { row, col, editableProps }: CustomCellArgs,
  options: ProjectListCellOptions = {},
): React.ReactNode | undefined {
  const id = String(row.id ?? '');
  const base = `/projects/${id}`;

  if (col.key === 'client_project') {
    const client = String(row.client_name ?? row.customer_name ?? '—');
    const projectName = typeof row.project_name === 'string' ? row.project_name.trim() : '';
    return (
      <Link href={base} prefetch={false} className="group block min-w-[10rem]">
        <span className="block font-semibold text-n-950 group-hover:text-shiroi-gold-dark group-hover:underline">
          {client}
        </span>
        {projectName && projectName !== client && (
          <span className="block text-xs text-n-500">{projectName}</span>
        )}
      </Link>
    );
  }

  if (col.key === 'status' && row.status) {
    const status = String(row.status);
    const colors = PROJECT_STATUS_PILL[status] ?? { pill: 'bg-n-100 text-n-700', dot: 'bg-n-500' };
    const label = col.options?.find((o) => o.value === status)?.label ?? status.replace(/_/g, ' ');
    return (
      <span {...editableProps}>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${colors.pill}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} aria-hidden />
          {sentenceCase(label)}
        </span>
      </span>
    );
  }

  if (col.key === 'system_size_kwp') {
    const num = row.system_size_kwp == null ? null : Number(row.system_size_kwp);
    return (
      <span {...editableProps}>
        {num == null || !Number.isFinite(num) ? (
          '—'
        ) : (
          <>
            <span className="font-medium text-n-900">{num.toFixed(1)}</span>{' '}
            <span className="text-xs text-n-400">kWp</span>
          </>
        )}
      </span>
    );
  }

  if (col.key === 'actions') {
    return (
      <div className="flex items-center justify-end gap-3">
        {options.onPeek && (
          <button
            type="button"
            title="Quick view: 12 steps"
            aria-label="Quick view"
            onClick={() =>
              options.onPeek?.(id, {
                client: String(row.client_name ?? row.customer_name ?? '—'),
                projectName: typeof row.project_name === 'string' && row.project_name.trim() ? row.project_name.trim() : null,
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-n-200 px-2 py-1 text-xs font-medium text-n-700 hover:border-shiroi-gold hover:text-shiroi-gold-dark"
          >
            <PanelRightOpen className="h-3.5 w-3.5" aria-hidden /> Steps
          </button>
        )}
        <Link
          href={`${base}?tab=execution`}
          prefetch={false}
          className="inline-flex items-center gap-1 text-sm text-shiroi-gold-dark hover:underline"
        >
          <Activity className="h-3.5 w-3.5" aria-hidden /> Activities
        </Link>
        <Link
          href={`${base}?tab=documents`}
          prefetch={false}
          title="Documents"
          aria-label="Documents"
          className="text-n-500 hover:text-n-900"
        >
          <FileText className="h-4 w-4" />
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="More actions"
              className="rounded p-0.5 text-n-500 hover:bg-n-100 hover:text-n-900"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href={base} prefetch={false}>Open project</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {PROJECT_PHASES.map((phase) => (
              <DropdownMenuItem key={phase.key} asChild>
                <Link href={`${base}?tab=${phase.steps[0]?.tab ?? 'details'}`} prefetch={false}>
                  {phase.number}. {phase.label}
                </Link>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={`${base}?tab=finance`} prefetch={false}>Invoices</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return undefined;
}

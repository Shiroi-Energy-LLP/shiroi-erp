'use client';

import * as React from 'react';
import Link from 'next/link';
import type { CustomCellArgs } from '@/components/data-table/data-table';
import { useLeadWorkspaceHref } from '@/components/leads/workspace/use-lead-workspace-href';

/** Opens the lead in the /sales workspace panel, keeping the list's filters. */
function LeadPanelLink({ id, children }: { id: string; children: React.ReactNode }) {
  const href = useLeadWorkspaceHref();
  return (
    <Link href={href.open(id)} prefetch={false} scroll={false} className="group block min-w-[10rem]">
      {children}
    </Link>
  );
}

/**
 * /sales list cell overrides for <DataTable customCell>. Returns undefined
 * for columns it doesn't handle so the generic renderer takes over.
 */
export function renderLeadListCell({ row, col, editableProps }: CustomCellArgs): React.ReactNode | undefined {
  const id = String(row.id ?? '');

  if (col.key === 'client_project') {
    const client = String(row.company_name ?? row.customer_name ?? '—');
    const projectName = typeof row.project_name === 'string' ? row.project_name.trim() : '';
    return (
      <LeadPanelLink id={id}>
        <span className="block font-semibold text-n-950 group-hover:text-shiroi-gold-dark group-hover:underline">
          {client}
        </span>
        {projectName && projectName !== client && (
          <span className="block text-xs text-n-500">{projectName}</span>
        )}
      </LeadPanelLink>
    );
  }

  if (col.key === 'estimated_size_kwp') {
    const num = row.estimated_size_kwp == null ? null : Number(row.estimated_size_kwp);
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

  return undefined;
}

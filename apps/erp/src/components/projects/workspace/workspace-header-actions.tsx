'use client';

import Link from 'next/link';
import { Maximize2, X } from 'lucide-react';
import { useWorkspaceHref } from './use-workspace-href';

/** Full Page + close (back to the table) for the workspace header. */
export function WorkspaceHeaderActions({ projectId }: { projectId: string }) {
  const href = useWorkspaceHref();
  return (
    <>
      <Link
        href={`/projects/${projectId}?tab=${href.activeTab}`}
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-n-200 bg-white px-3 text-sm font-medium text-n-800 hover:bg-n-50"
      >
        <Maximize2 className="h-3.5 w-3.5" aria-hidden /> Full Page
      </Link>
      <Link
        href={href.close()}
        scroll={false}
        aria-label="Close and go back to the projects table"
        title="Close (back to table)"
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-n-200 bg-white text-n-600 hover:bg-n-50 hover:text-n-900"
      >
        <X className="h-4 w-4" />
      </Link>
    </>
  );
}

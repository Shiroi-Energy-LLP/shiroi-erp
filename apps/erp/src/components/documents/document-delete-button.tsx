'use client';

/**
 * Small per-row "Delete" button for an indexed document. Wraps the
 * `softDeleteDocument` server action (documents-actions.ts).
 *
 * Role gating happens at the call site — the parent decides whether to render
 * this button. Confirms with the in-app `useConfirm()` dialog (matches the
 * pattern used by `delete-expense-button.tsx` and `project-files` row delete).
 */

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { softDeleteDocument } from '@/lib/documents-actions';
import { useConfirm } from '@repo/ui';

interface DocumentDeleteButtonProps {
  documentId: string;
  documentName: string;
}

export function DocumentDeleteButton({ documentId, documentName }: DocumentDeleteButtonProps) {
  const router = useRouter();
  const [busy, setBusy] = React.useState(false);
  const confirm = useConfirm();

  async function handle() {
    if (busy) return;
    const ok = await confirm({
      title: `Delete "${documentName}"?`,
      description: 'It will be hidden from the list but kept in storage.',
      confirmLabel: 'Delete document',
      destructive: true,
    });
    if (!ok) return;
    setBusy(true);
    const r = await softDeleteDocument(documentId);
    setBusy(false);
    if (!r.success) {
      alert(`Delete failed: ${r.error}`);
      return;
    }
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handle}
      disabled={busy}
      className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline disabled:opacity-50 shrink-0"
      title="Delete document"
    >
      <Trash2 className="h-3 w-3" />
      {busy ? 'Deleting…' : 'Delete'}
    </button>
  );
}

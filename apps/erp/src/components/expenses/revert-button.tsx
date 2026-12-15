'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, useConfirm } from '@repo/ui';
import { revertExpense } from '@/lib/expenses-actions';

export function RevertButton({ id, target }: { id: string; target: 'submitted' | 'verified' }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const confirm = useConfirm();
  async function handle() {
    const ok = await confirm({
      title: `Revert this expense to ${target}?`,
      description: `The expense goes back to the ${target} stage.`,
      confirmLabel: `Revert to ${target}`,
    });
    if (!ok) return;
    setSaving(true);
    const r = await revertExpense(id, target);
    setSaving(false);
    if (!r.success) { alert(r.error); return; }
    router.refresh();
  }
  return <Button variant="outline" onClick={handle} disabled={saving}>Revert to {target}</Button>;
}

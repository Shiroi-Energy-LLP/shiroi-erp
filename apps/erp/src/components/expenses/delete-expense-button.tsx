'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, useConfirm } from '@repo/ui';
import { deleteExpense } from '@/lib/expenses-actions';

export function DeleteExpenseButton({ id }: { id: string }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const confirm = useConfirm();
  async function handle() {
    const ok = await confirm({
      title: 'Delete this expense?',
      description: 'The expense is permanently deleted. This cannot be undone.',
      confirmLabel: 'Delete expense',
      destructive: true,
    });
    if (!ok) return;
    setSaving(true);
    const r = await deleteExpense(id);
    setSaving(false);
    if (!r.success) { alert(r.error); return; }
    router.push('/expenses');
  }
  return <Button variant="outline" onClick={handle} disabled={saving}>Delete</Button>;
}

'use client';

import { useState, useTransition } from 'react';
import { createLeadTask } from '@/lib/leads-task-actions';
import { Button, Input, Select } from '@repo/ui';

interface QuickAddTaskProps {
  leadId: string;
  employees: { id: string; full_name: string }[];
  currentUserId: string;
  /** One field per row, full width (slide-over layout). */
  stacked?: boolean;
  /** Called after a successful save (e.g. to close a slide-over). */
  onSuccess?: () => void;
}

export function QuickAddTask({ leadId, employees, currentUserId, stacked = false, onSuccess }: QuickAddTaskProps) {
  // Inline (card) layout uses fixed widths; stacked fills the slide-over width.
  const w = (inline: string) => (stacked ? 'w-full' : inline);
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState(currentUserId || '');
  const [dueDate, setDueDate] = useState(() => {
    const istNow = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    istNow.setDate(istNow.getDate() + 1);
    const y = istNow.getFullYear();
    const m = String(istNow.getMonth() + 1).padStart(2, '0');
    const d = String(istNow.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });
  const [priority, setPriority] = useState('medium');
  // Default to 'lead_followup' (the canonical "follow-up"). As of mig 197 the lead's
  // Next Follow-up date mirrors the earliest open lead task of ANY type, so picking
  // Call / Site-visit / Document still drives the date — it is NOT an opt-out.
  // (mig 193 added the task→lead mirror; mig 197 broadened it past lead_followup.)
  const [category, setCategory] = useState('lead_followup');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    startTransition(async () => {
      const result = await createLeadTask({
        leadId,
        title: title.trim(),
        assignedTo,
        dueDate,
        priority,
        category,
      });
      if (result.success) {
        setTitle('');
        setMessage({ type: 'success', text: 'Task created' });
        setTimeout(() => setMessage(null), 2000);
        onSuccess?.();
      } else {
        setMessage({ type: 'error', text: result.error ?? 'Failed' });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className={stacked ? 'space-y-4' : 'flex items-end gap-3 flex-wrap'}>
      <div className={w('flex-1 min-w-[200px]')}>
        <label className="text-xs font-medium text-n-500 mb-1 block">Task</label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Call back about site survey"
          className="h-9 text-sm"
          required
        />
      </div>
      <div className={w('w-44')}>
        <label className="text-xs font-medium text-n-500 mb-1 block">Assign To</label>
        <Select
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="h-9 text-sm"
        >
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.full_name} {emp.id === currentUserId ? '(Me)' : ''}
            </option>
          ))}
        </Select>
      </div>
      <div className={w('w-36')}>
        <label className="text-xs font-medium text-n-500 mb-1 block">Due Date</label>
        <Input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="h-9 text-sm"
          required
        />
      </div>
      <div className={w('w-32')}>
        <label className="text-xs font-medium text-n-500 mb-1 block">Type</label>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-9 text-sm"
        >
          <option value="call">Call</option>
          <option value="site_visit">Site visit</option>
          <option value="lead_followup">Follow-up</option>
          <option value="document">Document</option>
          <option value="payment_followup">Payment</option>
          <option value="general">Other</option>
        </Select>
      </div>
      <div className={w('w-28')}>
        <label className="text-xs font-medium text-n-500 mb-1 block">Priority</label>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="h-9 text-sm"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </Select>
      </div>
      <Button type="submit" size="sm" className="h-9" disabled={isPending}>
        {isPending ? 'Adding...' : 'Add Task'}
      </Button>
      {message && (
        <span className={`text-xs ${message.type === 'success' ? 'text-shiroi-green' : 'text-red-600'}`}>
          {message.text}
        </span>
      )}
    </form>
  );
}

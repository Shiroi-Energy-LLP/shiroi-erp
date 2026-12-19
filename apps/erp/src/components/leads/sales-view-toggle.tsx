'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { ChartGantt, List } from 'lucide-react';
import type { SalesViewMode } from '@/lib/lead-stage-progress';

const OPTIONS: { mode: SalesViewMode; label: string; Icon: typeof List }[] = [
  { mode: 'list', label: 'List View', Icon: List },
  { mode: 'stages', label: 'Gantt View', Icon: ChartGantt },
];

/** List / Gantt (stage grid) switch on /sales. Keeps the current filters. */
export function SalesViewToggle({ mode }: { mode: SalesViewMode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function href(next: SalesViewMode) {
    const sp = new URLSearchParams(searchParams.toString());
    if (next === 'list') sp.delete('mode');
    else sp.set('mode', next);
    sp.delete('page');
    const qs = sp.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return (
    <div role="tablist" aria-label="Sales view" className="inline-flex rounded-lg border border-n-200 bg-n-50 p-0.5">
      {OPTIONS.map(({ mode: m, label, Icon }) => {
        const active = m === mode;
        return (
          <Link
            key={m}
            href={href(m)}
            role="tab"
            aria-selected={active}
            prefetch={false}
            scroll={false}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              active ? 'bg-white text-n-950 shadow-sm' : 'text-n-500 hover:text-n-900'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </Link>
        );
      })}
    </div>
  );
}

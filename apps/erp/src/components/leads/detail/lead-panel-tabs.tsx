'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { LEAD_PANEL_TABS, type LeadPanelTab } from '@/components/leads/detail/lead-panel-tabs-constants';

/** Tab bar of the /sales workspace lead panel. Keeps list filters in the URL. */
export function LeadPanelTabs({ active, showPayments }: { active: LeadPanelTab; showPayments: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function href(tab: LeadPanelTab) {
    const sp = new URLSearchParams(searchParams.toString());
    if (tab === 'details') sp.delete('ltab');
    else sp.set('ltab', tab);
    return `${pathname}?${sp.toString()}`;
  }

  return (
    <nav className="-mb-px flex items-center gap-1 overflow-x-auto" aria-label="Lead sections">
      {LEAD_PANEL_TABS.filter((t) => t.key !== 'payments' || showPayments).map((t) => {
        const isActive = t.key === active;
        return (
          <Link
            key={t.key}
            href={href(t.key)}
            prefetch={false}
            scroll={false}
            aria-current={isActive ? 'page' : undefined}
            className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? 'border-shiroi-gold text-shiroi-gold-dark'
                : 'border-transparent text-n-500 hover:border-n-300 hover:text-n-900'
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}

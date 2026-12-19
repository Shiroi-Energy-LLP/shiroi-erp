'use client';

import { usePathname, useSearchParams } from 'next/navigation';

/**
 * URL helpers for the Projects-list workspace (/projects?open=<id>&ptab=<tab>).
 * Every link keeps the list's own params (search, status, year, page, sort…).
 */
export function useWorkspaceHref() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function build(mutate: (sp: URLSearchParams) => void): string {
    const sp = new URLSearchParams(searchParams.toString());
    mutate(sp);
    const qs = sp.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return {
    activeTab: searchParams.get('ptab') || 'details',
    openId: searchParams.get('open'),
    /** Open a project (keeps the current step tab when switching projects). */
    open: (id: string, keepTab = false) =>
      build((sp) => {
        sp.set('open', id);
        if (!keepTab) sp.delete('ptab');
      }),
    tab: (id: string, tab: string) =>
      build((sp) => {
        sp.set('open', id);
        sp.set('ptab', tab);
      }),
    page: (n: number) =>
      build((sp) => {
        if (n > 1) sp.set('page', String(n));
        else sp.delete('page');
      }),
    close: () =>
      build((sp) => {
        sp.delete('open');
        sp.delete('ptab');
      }),
  };
}

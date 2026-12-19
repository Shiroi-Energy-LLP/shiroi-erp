'use client';

import { usePathname, useSearchParams } from 'next/navigation';

/**
 * URL helpers for the /sales workspace (?open=<leadId>&ltab=<tab>). Every
 * link keeps the list's own params (filters, page, sort, mode…).
 */
export function useLeadWorkspaceHref() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function build(mutate: (sp: URLSearchParams) => void): string {
    const sp = new URLSearchParams(searchParams.toString());
    mutate(sp);
    const qs = sp.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return {
    openId: searchParams.get('open'),
    /** Open a lead (keeps the current tab when switching leads from the list). */
    open: (id: string, keepTab = false) =>
      build((sp) => {
        sp.set('open', id);
        if (!keepTab) sp.delete('ltab');
      }),
    page: (n: number) =>
      build((sp) => {
        if (n > 1) sp.set('page', String(n));
        else sp.delete('page');
      }),
    close: () =>
      build((sp) => {
        sp.delete('open');
        sp.delete('ltab');
      }),
  };
}

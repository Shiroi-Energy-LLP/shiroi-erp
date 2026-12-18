'use client';

import * as React from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Sheet, SheetContent, SheetTitle } from '@repo/ui';

/**
 * Wide right-side panel on the Projects list (?open=<id>&ptab=<tab>). The list
 * stays dimmed behind it. Closing (X, Esc, click outside) drops open/ptab from
 * the URL, so refresh / Back / shared links reopen the same panel.
 */
export function ProjectPanelShell({ title, children }: { title: string; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function close() {
    const sp = new URLSearchParams(searchParams.toString());
    sp.delete('open');
    sp.delete('ptab');
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <Sheet open onOpenChange={(o) => !o && close()}>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="flex w-full max-w-none flex-col gap-0 p-0 sm:max-w-none xl:w-[72vw] 2xl:w-[min(72vw,1280px)]"
      >
        <SheetTitle className="sr-only">{title}</SheetTitle>
        {children}
      </SheetContent>
    </Sheet>
  );
}

/** Placeholder while the panel's project loads. */
export function ProjectPanelSkeleton() {
  return (
    <div className="space-y-4 p-5">
      <div className="h-6 w-72 rounded bg-n-150 animate-pulse" />
      <div className="h-4 w-96 rounded bg-n-150 animate-pulse" />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-xl bg-n-150 animate-pulse" />
        ))}
      </div>
      <div className="h-64 rounded-xl bg-n-150 animate-pulse" />
    </div>
  );
}

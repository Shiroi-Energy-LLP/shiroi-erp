import * as React from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * Compact form-grid card used by the project Details step: icon + title on
 * the left, optional summary / action on the right, then a responsive grid
 * of boxed fields (about 4 per row at full width, 2 on narrow columns).
 */
export function FormSection({
  icon: Icon,
  title,
  aside,
  children,
}: {
  icon: LucideIcon;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-n-200 bg-white">
      <header className="flex items-center justify-between gap-3 border-b border-n-100 px-4 py-2.5">
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-n-900">
          <Icon className="h-4 w-4 text-shiroi-gold-dark" aria-hidden />
          {title}
        </h3>
        {aside}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

/** Responsive field grid for FormSection. Use `col-span-2` on wide fields. */
export const FORM_GRID = 'grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-[repeat(auto-fill,minmax(150px,1fr))]';

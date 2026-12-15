import * as React from 'react';
import { cn } from '@repo/ui';

interface PageStateProps {
  /** Short line in sentence case that says what happened. */
  title: string;
  /** One or two sentences: why it happened, if known, and what to do next. */
  description: React.ReactNode;
  /** Buttons or links that get the user moving again. */
  actions?: React.ReactNode;
  /** Small print under the actions, such as an error reference. */
  footnote?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * Full-page state for errors and missing records inside the ERP shell.
 * Keeps the sidebar and top bar in place so the user is never stranded.
 */
export function PageState({ title, description, actions, footnote, icon, className }: PageStateProps) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center',
        className,
      )}
    >
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-shiroi-solar-bg text-shiroi-gold-dark">
          {icon}
        </div>
      )}
      <h1 className="font-heading text-xl font-bold text-n-900">{title}</h1>
      <div className="mt-2 text-sm leading-relaxed text-n-600">{description}</div>
      {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{actions}</div>}
      {footnote && <p className="mt-6 text-xs text-n-500">{footnote}</p>}
    </div>
  );
}

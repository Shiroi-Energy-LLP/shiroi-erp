'use client';

import * as React from 'react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@repo/ui';

interface SlideOverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Small uppercase label above the title, e.g. "DAILY ACTIVITY". */
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

/** Right-hand slide-over form used on the lead tabs (Log Activity, Add Task). */
export function SlideOver({ open, onOpenChange, eyebrow, title, description, children }: SlideOverProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader className="border-b border-n-200 pb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-shiroi-gold-dark">{eyebrow}</span>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        <div className="p-6">{children}</div>
      </SheetContent>
    </Sheet>
  );
}

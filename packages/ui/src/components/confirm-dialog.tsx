'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Button } from './button';
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
} from './dialog';

/**
 * In-app replacement for `window.confirm()`.
 *
 * - `ConfirmDialog` is the controlled alert dialog (role="alertdialog").
 * - `ConfirmProvider` + `useConfirm()` give a promise-based API:
 *
 *     const confirm = useConfirm();
 *     if (!(await confirm({ title, description, confirmLabel, destructive }))) return;
 *
 * Escape, clicking the overlay and the Cancel button all resolve `false`.
 * Destructive prompts start focus on Cancel so Enter never deletes by accident.
 */

export interface ConfirmOptions {
  /** Short question in sentence case, naming the thing: "Delete this expense?" */
  title: string;
  /** What happens and whether it can be undone. */
  description?: React.ReactNode;
  /** Specific verb for the confirm button: "Delete expense", "Mark as won". */
  confirmLabel: string;
  /** Defaults to "Cancel". */
  cancelLabel?: string;
  /** Uses the destructive button style and starts focus on Cancel. */
  destructive?: boolean;
}

export interface ConfirmDialogProps extends ConfirmOptions {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Called after the dialog closes, once focus can be restored. */
  onCloseAutoFocus?: (event: Event) => void;
}

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
  onCloseAutoFocus,
}: ConfirmDialogProps) {
  const cancelRef = React.useRef<HTMLButtonElement>(null);
  const confirmRef = React.useRef<HTMLButtonElement>(null);

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogOverlay />
        <DialogPrimitive.Content
          role="alertdialog"
          aria-modal="true"
          {...(description ? {} : { 'aria-describedby': undefined })}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            (destructive ? cancelRef : confirmRef).current?.focus();
          }}
          onCloseAutoFocus={onCloseAutoFocus}
          className="fixed left-[50%] top-[50%] z-50 w-[calc(100%-2rem)] max-w-md translate-x-[-50%] translate-y-[-50%] rounded-lg border border-n-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          <DialogHeader>
            <DialogTitle className="leading-snug">{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </DialogHeader>
          <DialogFooter className="mt-6 gap-2 sm:gap-0">
            <Button ref={cancelRef} type="button" variant="outline" onClick={onCancel}>
              {cancelLabel}
            </Button>
            <Button
              ref={confirmRef}
              type="button"
              variant={destructive ? 'destructive' : 'default'}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </DialogFooter>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = React.createContext<ConfirmFn | null>(null);

interface PendingConfirm {
  options: ConfirmOptions;
  resolve: (value: boolean) => void;
}

function ConfirmProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  // Options stay set after closing so the text doesn't vanish mid-animation.
  const [options, setOptions] = React.useState<ConfirmOptions | null>(null);
  const pendingRef = React.useRef<PendingConfirm | null>(null);
  const returnFocusRef = React.useRef<HTMLElement | null>(null);

  const settle = React.useCallback((value: boolean) => {
    const pending = pendingRef.current;
    pendingRef.current = null;
    setOpen(false);
    pending?.resolve(value);
  }, []);

  const confirm = React.useCallback<ConfirmFn>((next) => {
    // A new prompt replaces any open one; the old one counts as cancelled.
    pendingRef.current?.resolve(false);
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    returnFocusRef.current = active instanceof HTMLElement ? active : null;
    return new Promise<boolean>((resolve) => {
      pendingRef.current = { options: next, resolve };
      setOptions(next);
      setOpen(true);
    });
  }, []);

  // Never leave a caller waiting if the provider unmounts.
  React.useEffect(() => {
    return () => {
      pendingRef.current?.resolve(false);
      pendingRef.current = null;
    };
  }, []);

  const handleCloseAutoFocus = React.useCallback((event: Event) => {
    // Radix would focus a <DialogTrigger>; there is none, so send focus back
    // to whatever the user was on when the prompt opened.
    event.preventDefault();
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target && target.isConnected) target.focus();
  }, []);

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {options ? (
        <ConfirmDialog
          {...options}
          open={open}
          onConfirm={() => settle(true)}
          onCancel={() => settle(false)}
          onCloseAutoFocus={handleCloseAutoFocus}
        />
      ) : null}
    </ConfirmContext.Provider>
  );
}

function useConfirm(): ConfirmFn {
  const confirm = React.useContext(ConfirmContext);
  if (!confirm) {
    throw new Error('useConfirm must be used inside <ConfirmProvider>');
  }
  return confirm;
}

export { ConfirmDialog, ConfirmProvider, useConfirm };
export type { ConfirmFn };

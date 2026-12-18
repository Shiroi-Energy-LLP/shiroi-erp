'use client';

import * as React from 'react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@repo/ui';

/** sessionStorage key set by the login form right after a successful sign-in. */
export const WELCOME_POPUP_FLAG = 'shiroi:show-welcome';

/**
 * Shows a one-time "Hello <name>" popup on the dashboard immediately after login.
 * The login form sets the flag; this component consumes (clears) it, so a refresh
 * or later visit to the dashboard does not show the popup again.
 */
export function WelcomePopup({ fullName }: { fullName: string }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    try {
      if (window.sessionStorage.getItem(WELCOME_POPUP_FLAG) === '1') {
        window.sessionStorage.removeItem(WELCOME_POPUP_FLAG);
        setOpen(true);
      }
    } catch {
      // sessionStorage unavailable (e.g. privacy mode) — skip the greeting.
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Hello {fullName}</DialogTitle>
          <DialogDescription>Welcome back to Shiroi ERP.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Let&apos;s go</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

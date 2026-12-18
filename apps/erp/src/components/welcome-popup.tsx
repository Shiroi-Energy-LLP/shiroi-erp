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

/** localStorage key holding the login session id that was last greeted. */
const GREETED_SESSION_KEY = 'shiroi:welcomed-session';

/**
 * Shows a "Hello <name>" popup once per login.
 *
 * Mounted in the (erp) layout, so it appears on whatever page the user lands on
 * first, as soon as the shell renders — it no longer waits for the dashboard's
 * data queries. "Once per login" is keyed on the Supabase `session_id` claim,
 * which is new on every sign-in and stable across token refreshes, so it works
 * for every way of signing in and is not shown again on refresh, navigation or
 * in a second tab of the same login.
 */
export function WelcomePopup({ fullName, sessionId }: { fullName: string; sessionId: string | null }) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!sessionId) return;
    try {
      if (window.localStorage.getItem(GREETED_SESSION_KEY) !== sessionId) {
        window.localStorage.setItem(GREETED_SESSION_KEY, sessionId);
        setOpen(true);
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode) — skip the greeting.
    }
  }, [sessionId]);

  const name = fullName.trim() || 'there';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Hello {name}</DialogTitle>
          <DialogDescription>Welcome back to Shiroi ERP.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Let&apos;s go</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

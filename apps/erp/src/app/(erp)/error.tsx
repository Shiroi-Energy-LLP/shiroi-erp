'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@repo/ui';
import { PageState } from '@/components/states';

export default function ERPError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <PageState
      icon={<AlertTriangle className="h-6 w-6" aria-hidden="true" />}
      title="This page didn't load"
      description={
        <>
          Something went wrong on our side while loading it. The rest of the ERP still works,
          and the error has been logged for the team. Try again, and if it keeps happening,
          share the reference below with the ERP team.
        </>
      }
      actions={
        <>
          <Button onClick={reset}>Try again</Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        </>
      }
      footnote={error.digest ? <>Reference: <span className="font-mono">{error.digest}</span></> : undefined}
    />
  );
}

'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function GlobalError({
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
    <html lang="en">
      <body style={{ margin: 0, background: '#FBF8F2' }}>
        <div
          style={{
            padding: '4rem 1rem',
            textAlign: 'center',
            fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
            background: '#FBF8F2',
            color: '#221C12',
          }}
        >
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>The ERP didn&apos;t load</h1>
          <p style={{ color: '#5A5E6B', marginTop: '0.5rem', fontSize: '0.875rem' }}>
            Something went wrong on our side, and the error has been logged for the team.
            Try again in a moment.
          </p>
          {error.digest && (
            <p style={{ color: '#5A5E6B', marginTop: '1rem', fontSize: '0.75rem' }}>
              Reference: {error.digest}
            </p>
          )}
          <button
            onClick={reset}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#E08A00',
              color: '#1F1709',
              fontWeight: 600,
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

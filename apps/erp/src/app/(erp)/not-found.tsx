import Link from 'next/link';
import { SearchX } from 'lucide-react';
import { Button } from '@repo/ui';
import { PageState } from '@/components/states';

export default function ERPNotFound() {
  return (
    <PageState
      icon={<SearchX className="h-6 w-6" aria-hidden="true" />}
      title="We couldn't find that record"
      description={
        <>
          It may have been deleted or merged into another record, or the link may be
          incomplete. Search for it from the list it belongs to.
        </>
      }
      actions={
        <Button variant="ghost" asChild>
          <Link href="/dashboard">Go to dashboard</Link>
        </Button>
      }
    />
  );
}

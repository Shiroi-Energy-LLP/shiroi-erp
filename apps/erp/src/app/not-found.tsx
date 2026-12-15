import Link from 'next/link';
import { Button, LogoMark } from '@repo/ui';
import { PageState } from '@/components/states';

export const metadata = {
  title: 'Page not found · Shiroi Energy ERP',
};

export default function RootNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-n-050">
      <LogoMark size={40} />
      <PageState
        className="py-8"
        title="We couldn't find that page"
        description="The address may be mistyped, or the page may have moved."
        actions={
          <Button asChild>
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
        }
      />
    </div>
  );
}

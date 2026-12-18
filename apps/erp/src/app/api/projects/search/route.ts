import { NextRequest, NextResponse } from 'next/server';
import { searchProjectsTypeahead } from '@/lib/projects-queries';
import { getUser } from '@/lib/auth';

/**
 * Projects typeahead (search box on /projects). A GET route handler instead of a
 * server action so requests run in parallel and the client can abort stale ones
 * — server actions are serialized and block router navigations behind them.
 * RLS still applies: the search runs on the cookie-bound server client.
 */
export async function GET(request: NextRequest) {
  const user = await getUser();
  if (!user) return NextResponse.json([], { status: 401 });

  const q = request.nextUrl.searchParams.get('q') ?? '';
  if (q.trim().length < 2) return NextResponse.json([]);

  const hits = await searchProjectsTypeahead(q.slice(0, 100));
  return NextResponse.json(hits, { headers: { 'Cache-Control': 'private, no-store' } });
}

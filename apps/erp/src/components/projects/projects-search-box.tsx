'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Loader2 } from 'lucide-react';
import type { ProjectSearchHit } from '@/lib/projects-queries';

/**
 * Projects list search: keeps the ?search= URL-filter behavior (debounced,
 * like SearchInput) AND shows typeahead suggestions "Customer – Project Name"
 * that navigate straight to the project (spec 2026-06-11 #3).
 *
 * Perf (2026-12-18): suggestions come from GET /api/projects/search with an
 * AbortController (stale requests are cancelled, out-of-order replies dropped).
 * They used to be a server action — Next.js runs actions one at a time and
 * queues navigations behind them, so the list refresh and the suggestions
 * waited on each other on every keystroke. The list refresh runs in a
 * transition so the icon spins while the table reloads.
 */
export function ProjectsSearchBox() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = React.useState(searchParams.get('search') ?? '');
  const [hits, setHits] = React.useState<ProjectSearchHit[]>([]);
  const [open, setOpen] = React.useState(false);
  const [searching, setSearching] = React.useState(false);
  const [highlighted, setHighlighted] = React.useState(-1);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const urlTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const rpcTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const inflight = React.useRef<AbortController | null>(null);
  const [isListPending, startListTransition] = React.useTransition();

  React.useEffect(() => () => {
    if (urlTimer.current) clearTimeout(urlTimer.current);
    if (rpcTimer.current) clearTimeout(rpcTimer.current);
    inflight.current?.abort();
  }, []);

  function pushUrl(next: string) {
    const trimmed = next.trim();
    // Skip no-op navigations (e.g. a trailing space) — each one re-renders the page.
    if (trimmed === (searchParams.get('search') ?? '')) return;
    const sp = new URLSearchParams(searchParams.toString());
    if (trimmed) sp.set('search', trimmed); else sp.delete('search');
    sp.delete('page');
    startListTransition(() => {
      router.replace(sp.toString() ? `/projects?${sp.toString()}` : '/projects');
    });
  }

  async function fetchHits(q: string) {
    inflight.current?.abort();
    const ctrl = new AbortController();
    inflight.current = ctrl;
    try {
      const res = await fetch(`/api/projects/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
      const results: ProjectSearchHit[] = res.ok ? await res.json() : [];
      if (inflight.current !== ctrl) return; // a newer request superseded this one
      setHits(results);
      setOpen(true);
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return;
      console.error('[ProjectsSearchBox] suggestions failed:', { error: e, timestamp: new Date().toISOString() });
      if (inflight.current === ctrl) setHits([]);
    } finally {
      if (inflight.current === ctrl) setSearching(false);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setValue(next);
    setHighlighted(-1);
    if (urlTimer.current) clearTimeout(urlTimer.current);
    urlTimer.current = setTimeout(() => pushUrl(next), 400);
    if (rpcTimer.current) clearTimeout(rpcTimer.current);
    if (next.trim().length >= 2) {
      setSearching(true);
      setOpen(true);
      rpcTimer.current = setTimeout(() => { void fetchHits(next.trim()); }, 200);
    } else {
      inflight.current?.abort();
      inflight.current = null;
      setHits([]);
      setSearching(false);
      setOpen(false);
    }
  }

  React.useEffect(() => {
    if (!open) return;
    function onMouseDown(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [open]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && (highlighted < 0 || !open)) {
      // Apply the list filter now instead of waiting out the debounce.
      if (urlTimer.current) clearTimeout(urlTimer.current);
      pushUrl(value);
      setOpen(false);
      return;
    }
    if (!open || hits.length === 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlighted((h) => Math.min(h + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHighlighted((h) => Math.max(h - 1, 0)); }
    else if (e.key === 'Enter' && highlighted >= 0) {
      const selected = hits[highlighted];
      if (!selected) return;
      e.preventDefault();
      setOpen(false);
      router.push(`/projects/${selected.id}`);
    } else if (e.key === 'Escape') { setOpen(false); setHighlighted(-1); }
  }

  return (
    <div ref={containerRef} className="relative w-64">
      {searching || isListPending ? (
        <Loader2 className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-n-400 animate-spin pointer-events-none" />
      ) : (
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-n-400 pointer-events-none" />
      )}
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => { if (hits.length > 0) setOpen(true); }}
        placeholder="Search customer, project name or number…"
        autoComplete="off"
        className="w-full h-9 pl-8 pr-3 border border-n-300 rounded-md bg-white text-sm focus:outline-none focus:ring-1 focus:ring-shiroi-gold"
      />
      {open && (searching || hits.length > 0) && (
        <div className="absolute z-50 mt-1 w-[22rem] rounded-md border border-n-200 bg-white shadow-md max-h-72 overflow-y-auto">
          {searching && hits.length === 0 && (
            <div className="px-3 py-2 text-sm text-n-400">Searching…</div>
          )}
          <ul role="listbox">
            {hits.map((h, i) => (
              <li key={h.id} role="option" aria-selected={i === highlighted}
                onMouseDown={(e) => { e.preventDefault(); setOpen(false); router.push(`/projects/${h.id}`); }}
                onMouseEnter={() => setHighlighted(i)}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer select-none ${
                  i === highlighted ? 'bg-n-100 text-n-900' : 'text-n-700'
                }`}>
                <span className="truncate text-sm">
                  {h.customer_name ?? '—'}{h.project_name ? ` – ${h.project_name}` : ''}
                </span>
                {h.project_number && (
                  <span className="ml-2 text-xs text-n-400 flex-shrink-0 font-mono">{h.project_number}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

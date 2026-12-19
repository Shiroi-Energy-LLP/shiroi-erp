'use client';

import * as React from 'react';

export interface BoqCategoryChip {
  value: string;
  label: string;
  count: number;
}

/**
 * Category filter dropdown for the BOQ table: "All categories (n)" plus one
 * option per category with its item count. Filters rows in the DOM (rows carry
 * data-category) and keeps the "Showing x of y" counter in step.
 */
export function BoqCategoryFilterWrapper({
  categories,
  total,
}: {
  categories: BoqCategoryChip[];
  total: number;
}) {
  const [current, setCurrent] = React.useState('');

  function select(cat: string) {
    setCurrent(cat);
    let shown = 0;
    document.querySelectorAll<HTMLElement>('.boq-row').forEach((row) => {
      const visible = !cat || row.dataset.category === cat;
      row.style.display = visible ? '' : 'none';
      if (visible) shown += 1;
    });
    const counter = document.getElementById('boq-showing-count');
    if (counter) counter.textContent = String(shown);
  }

  if (categories.length <= 1) return null;

  return (
    <label className="flex items-center gap-2 text-[12px] text-n-600">
      <span className="font-medium">Category</span>
      <select
        value={current}
        onChange={(e) => select(e.target.value)}
        className="h-8 min-w-[200px] rounded-md border border-n-200 bg-white px-2 text-[12px] text-n-900 focus:outline-none focus:ring-1 focus:ring-shiroi-gold"
      >
        <option value="">All categories ({total})</option>
        {categories.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label} ({c.count})
          </option>
        ))}
      </select>
    </label>
  );
}

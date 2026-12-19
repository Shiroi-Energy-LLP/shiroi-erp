'use client';

import * as React from 'react';

export interface BoqCategoryChip {
  value: string;
  label: string;
  count: number;
}

/**
 * Category filter chips for the BOQ table: "All (n)" plus one chip per
 * category with its item count. Filters rows in the DOM (rows carry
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

  const chip = (value: string, label: string, count: number) => {
    const active = current === value;
    return (
      <button
        key={value || '__all'}
        type="button"
        onClick={() => select(value)}
        aria-pressed={active}
        className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
          active
            ? 'border-shiroi-gold-dark bg-shiroi-gold-dark text-white'
            : 'border-n-200 bg-white text-n-700 hover:border-n-300'
        }`}
      >
        {label} ({count})
      </button>
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {chip('', 'All', total)}
      {categories.map((c) => chip(c.value, c.label, c.count))}
    </div>
  );
}

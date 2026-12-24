"use client";

import { useState } from "react";

/**
 * Interactive timeline. Years on the left (a row on mobile),
 * the selected milestone in a glass panel on the right.
 * Arrow keys move between tabs.
 */
export default function JourneyTabs({ items }) {
  const [i, setI] = useState(0);
  const current = items[i];
  const last = items.length - 1;

  const onKeyDown = (e) => {
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = i === 0 ? last : i - 1;
    if (next === null) return;
    e.preventDefault();
    setI(next);
    document.getElementById(`journey-tab-${next}`)?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div
        role="tablist"
        aria-label="Institute milestones"
        aria-orientation="vertical"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:col-span-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {items.map((item, idx) => {
          const selected = idx === i;
          return (
           <button
              key={`${item.year}-${idx}`}
              id={`journey-tab-${idx}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="journey-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setI(idx)}
              onKeyDown={onKeyDown}
              className={`shrink-0 rounded-2xl px-5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC285] lg:px-6 lg:py-4 ${
                selected
                  ? "bg-[#C5A15B] text-[#14070B]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              <span className="block font-serif text-xl font-black lg:text-2xl">{item.year}</span>
              <span className="hidden text-sm font-medium lg:block">{item.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={i}
        id="journey-panel"
        role="tabpanel"
        aria-labelledby={`journey-tab-${i}`}
        className="about-fade relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8 lg:col-span-8"
      >
        <p
          aria-hidden="true"
          className="font-serif text-[clamp(3.5rem,9vw,6.5rem)] font-black leading-none text-transparent"
          style={{ WebkitTextStroke: "1.5px rgba(223,194,133,0.7)" }}
        >
          {current.year}
        </p>
        <h3 className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">
          {current.title}
        </h3>
        <p className="mt-3 max-w-xl text-base leading-8 text-white/80">{current.text}</p>

        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#C5A15B] transition-[width] duration-500"
            style={{ width: `${((i + 1) / items.length) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-white/60">
          Milestone {i + 1} of {items.length}
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { planPhases } from "@/content";
import { fitPlan } from "@/lib/plan";

const MIN = 30;
const MAX = 360;
const shades = ["#5B73FF", "#8294FF", "#A8B4FF", "#D0D7FF"];
const at = (day: number) => `${(day / MAX) * 100}%`;

export function PlanDemo() {
  const [total, setTotal] = useState(90);
  const phases = fitPlan(planPhases, total);

  return (
    <div className="shrink-0 p-5 sm:px-8 sm:py-6">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h4 className="text-xl font-medium">One saved plan fits any deadline</h4>
          <p className="mt-1 text-muted">Sample plan. Drag to change the deadline.</p>
        </div>
        <output htmlFor="plan-days" className="shrink-0 text-right text-4xl leading-none font-medium tracking-tight tabular-nums sm:text-5xl">
          {total}
          <span className="ml-2 text-base font-normal tracking-normal text-muted">days</span>
        </output>
      </div>

      {/* The bar is drawn on a 360-day scale, so it ends exactly at the slider handle. */}
      <div className="mt-6">
        <div className="h-14 rounded-sm bg-bg sm:h-12">
          <div className="flex h-full gap-0.5 overflow-hidden rounded-sm" style={{ width: at(total) }}>
            {phases.map((p, i) => (
              <div key={i} style={{ flex: `${p.days} 0 0`, background: shades[i] }} />
            ))}
          </div>
        </div>
        <div className="relative h-11">
          <div className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
          <input
            id="plan-days"
            type="range"
            min={MIN}
            max={MAX}
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
            aria-label="Plan length"
            aria-valuetext={`${total} days`}
            className="plan-range absolute top-0"
            style={{ left: `calc(${at(MIN)} - 14px)`, width: `calc(${at(MAX - MIN)} + 28px)` }}
          />
        </div>
        <div aria-hidden="true" className="relative h-6 text-sm text-muted tabular-nums">
          {[30, 90, 180, 270, 360].map((day) => (
            <span key={day} className="absolute -translate-x-1/2" style={{ left: at(day) }}>
              {day}
            </span>
          ))}
        </div>
      </div>

      <ol className="mt-6 grid grid-cols-1 border-t border-line sm:grid-cols-4 sm:gap-6 sm:border-0">
        {phases.map((p, i) => (
          <li
            key={i}
            className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-b last:border-0 border-line py-3 tabular-nums sm:block sm:border-0 sm:py-0"
          >
            <span className="flex items-center gap-2.5">
              <span className="size-2.5 rounded-[2px]" style={{ background: shades[i] }} />
              Phase {i + 1}
            </span>
            <span className="row-span-2 font-medium sm:mt-1.5 sm:block sm:text-lg">
              Days {p.start} to {p.end}
            </span>
            <span className="pl-5 text-sm text-muted sm:block sm:pl-0">Stored as {p.share}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

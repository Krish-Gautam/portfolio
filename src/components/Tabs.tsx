"use client";

import { useId } from "react";

type Props = { label: string; names: string[]; index: number; onPick: (index: number) => void };

/** A keyboard-friendly tab row. Pair it with one panel, using `useTabs` for the ids. */
export function TabList({ label, names, index, onPick, id }: Props & { id: string }) {
  const onKeyDown = (e: React.KeyboardEvent) => {
    const next = {
      ArrowRight: (index + 1) % names.length,
      ArrowLeft: (index - 1 + names.length) % names.length,
      Home: 0,
      End: names.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onPick(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };
  return (
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex">
      {names.map((name, i) => (
        <button
          key={name}
          id={`${id}-tab-${i}`}
          type="button"
          role="tab"
          aria-selected={i === index}
          aria-controls={`${id}-panel`}
          tabIndex={i === index ? 0 : -1}
          onClick={() => onPick(i)}
          className="h-11 border-b-2 border-transparent px-3 text-[15px] text-muted transition-colors -outline-offset-2 hover:text-text active:bg-hover aria-selected:border-(--accent) aria-selected:text-text sm:px-4"
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export function useTabs(index: number) {
  const id = useId();
  return { id, panel: { id: `${id}-panel`, role: "tabpanel", "aria-labelledby": `${id}-tab-${index}` } };
}

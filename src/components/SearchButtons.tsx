"use client";

import { motion } from "motion/react";
import { intro, questions } from "@/content";
import { openMenu, useShortcut } from "./CommandMenu";
import { Icon } from "./Icon";

const press = { whileTap: { scale: 0.985 }, transition: { type: "spring", stiffness: 700, damping: 30 } } as const;

export function HeaderSearch() {
  const shortcut = useShortcut();
  return (
    <button
      type="button"
      onClick={() => openMenu()}
      aria-label="Search"
      aria-keyshortcuts="Control+K Meta+K"
      className="flex h-11 items-center gap-2.5 rounded-md border border-line px-3.5 text-muted transition-colors hover:border-line-strong hover:text-text active:bg-hover sm:h-9 sm:px-3"
    >
      <Icon name="search" />
      <span className="hidden text-sm sm:inline">{shortcut}</span>
    </button>
  );
}

export function CommandBar() {
  const shortcut = useShortcut();
  return (
    <div>
      <motion.button
        type="button"
        onClick={() => openMenu()}
        {...press}
        aria-keyshortcuts="Control+K Meta+K"
        className="group flex h-16 w-full items-center gap-3 rounded-lg border border-line-strong bg-raised px-4 text-left text-base text-muted transition-colors hover:border-muted hover:bg-hover hover:text-text active:border-text sm:h-[72px] sm:gap-4 sm:px-6 sm:text-xl"
      >
        <Icon name="search" className="sm:size-5" />
        <span className="flex-1">{intro.search}</span>
        <span aria-hidden="true" className="hidden rounded-sm border border-line-strong px-2 py-0.5 text-sm sm:block">
          {shortcut}
        </span>
      </motion.button>
      <div className="mt-3 flex flex-wrap gap-x-7 text-[15px] text-muted">
        {[questions[3].q, questions[0].q].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => openMenu(q)}
            className="min-h-11 rounded-sm text-left underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-text hover:decoration-text active:text-muted"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

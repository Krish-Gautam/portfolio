"use client";

import { openMenu, useShortcut } from "./CommandMenu";
import { Icon } from "./Icon";

export function HeaderSearch() {
  const shortcut = useShortcut();
  return (
    <button
      type="button"
      onClick={() => openMenu()}
      aria-label="Search"
      aria-keyshortcuts="Control+K Meta+K"
      className="flex h-11 items-center gap-2.5 rounded-md border border-white/35 px-3.5 transition-colors hover:border-white/70 active:bg-white/15 sm:h-9 sm:px-3"
    >
      <Icon name="search" />
      <span className="hidden text-sm sm:inline">{shortcut}</span>
    </button>
  );
}

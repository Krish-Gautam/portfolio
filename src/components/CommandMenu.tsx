"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { email, intro, links, projects, projectsUsing, questions, stack } from "@/content";
import { copyText } from "@/lib/copy";
import { search } from "@/lib/search";
import { Icon, type IconName } from "./Icon";

type Item = {
  id: string;
  group: string;
  icon: IconName;
  title: string;
  /** Extra words to search, never shown. */
  text?: string;
  hint?: string;
  color?: string;
  /** Shown inside the menu when the item is chosen. */
  answer?: string;
  href?: string;
  copy?: string;
};

const list = new Intl.ListFormat("en");

const items: Item[] = [
  ...questions.map(({ q, a }, i) => ({
    id: `question-${i}`,
    group: "Questions",
    icon: "question" as const,
    title: q,
    text: a,
    answer: a,
  })),
  ...projects.map(({ id, name, color, body, tech }) => ({
    id,
    group: "Projects",
    icon: "section" as const,
    title: name,
    text: [...body, ...tech].join(" "),
    color,
    href: `#${id}`,
    hint: "Go to project",
  })),
  { id: "copy", group: "Contact and links", icon: "copy", title: "Copy my email", text: "contact mail hire", hint: email, copy: email },
  { id: "github", group: "Contact and links", icon: "out", title: "GitHub", text: "code contact link", hint: "Open site", href: links.github },
  { id: "linkedin", group: "Contact and links", icon: "out", title: "LinkedIn", text: "contact link", hint: "Open site", href: links.linkedin },
  { id: "instagram", group: "Contact and links", icon: "out", title: "Instagram", text: "contact social link", hint: "Open site", href: links.instagram },
  ...[
    ["Intro", "top", "home start"],
    ["About", "about", "who education college degree"],
    ["Tech stack", "stack", "skills tools"],
    ["Projects", "projects", "work"],
    ["Questions and answers", "questions", "faq"],
    ["Contact", "contact", "email hire"],
  ].map(([title, id, text]) => ({ id: `to-${id}`, group: "Go to", icon: "section" as const, title, text, href: `#${id}` })),
  ...stack.groups.flatMap(({ name, items }) =>
    items.map((skill) => {
      const used = projectsUsing(skill).map((p) => p.name);
      return {
        id: `skill-${skill}`,
        group: "Skills",
        icon: "skill" as const,
        title: skill,
        text: `${name} skill stack`,
        hint: name,
        answer: used.length
          ? `I used it in ${list.format(used)}.`
          : "Part of what I build with. It isn’t in the tech lists of these three projects.",
      };
    }),
  ),
];

const OPEN = "open-command-menu";

/** Opens the menu from anywhere on the page, optionally with a search already typed. */
export const openMenu = (query = "") => window.dispatchEvent(new CustomEvent(OPEN, { detail: query }));

const noChange = () => () => {};
export const useShortcut = () =>
  useSyncExternalStore(noChange, () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"), () => "Ctrl K");

export function CommandMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(0);
  // undefined: nothing chosen yet, so a question that matches best answers itself. null: closed by the visitor.
  const [chosen, setChosen] = useState<string | null>();
  const [copy, setCopy] = useState<"done" | "failed">();

  const results = search(items, query);
  const groups = [...new Set(results.map((r) => r.group))].map((name) => ({
    name,
    items: results.filter((r) => r.group === name),
  }));
  const flat = groups.flatMap((g) => g.items);
  const active = flat[picked];
  const answered = chosen === undefined && query.trim() && flat[0]?.answer ? flat[0].id : chosen;
  const answer = flat.find((i) => i.id === answered)?.answer;

  const type = (value: string) => {
    setQuery(value);
    setPicked(0);
    setChosen(undefined);
    setCopy(undefined);
  };

  useEffect(() => {
    const show = (q: string) => {
      type(q);
      setOpen(true);
      if (!dialog.current!.open) dialog.current!.showModal();
    };
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail);
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      e.preventDefault();
      if (dialog.current!.open) dialog.current!.close();
      else show("");
    };
    window.addEventListener(OPEN, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const pick = (index: number) => {
    setPicked(index);
    document.getElementById(`${listId}-${flat[index].id}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  const run = async (item: Item) => {
    if (item.answer) return setChosen(answered === item.id ? null : item.id);
    if (item.copy) {
      setCopy(await copyText(item.copy));
      return;
    }
    dialog.current!.close();
    if (item.href!.startsWith("#")) {
      // Clearing the hash first makes choosing the same place twice work.
      history.replaceState(null, "", location.pathname + location.search);
      location.assign(item.href!);
    }
    else window.open(item.href, "_blank", "noopener,noreferrer");
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing || !flat.length) return;
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (move) {
      e.preventDefault();
      pick((picked + move + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(active);
    }
  };

  const status = {
    done: `Copied ${email}`,
    failed: `Your browser blocked copying. The address is ${email}`,
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search"
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === e.currentTarget && dialog.current!.close()}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent text-text sm:mx-auto sm:mt-[12vh] sm:h-auto sm:w-[680px]"
    >
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="flex h-full flex-col overflow-hidden bg-raised sm:h-auto sm:max-h-[min(620px,74vh)] sm:rounded-lg sm:border sm:border-line-strong"
      >
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-line pr-2 pl-5 transition-colors has-[input:focus]:border-line-strong">
          <Icon name="search" className="text-muted" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={active && `${listId}-${active.id}`}
            aria-autocomplete="list"
            aria-label={intro.search}
            placeholder={intro.search}
            value={query}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            className="h-full min-w-0 flex-1 bg-transparent text-base sm:text-lg outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={() => dialog.current!.close()}
            aria-label="Close search"
            className="grid size-11 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-text active:bg-line"
          >
            <Icon name="close" />
          </button>
        </div>

        <div id={listId} role="listbox" aria-label="Results" className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
          {groups.map((group) => (
            <div key={group.name} role="group" aria-label={group.name} className="pb-2">
              <div aria-hidden="true" className="px-3 pt-2.5 pb-1.5 text-sm text-muted">
                {group.name}
              </div>
              {group.items.map((item) => {
                const index = flat.indexOf(item);
                const isActive = index === picked;
                const isAnswered = item.id === answered;
                const copied = item.copy && copy === "done";
                return (
                  <div
                    key={item.id}
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={isActive}
                    onPointerMove={() => !isActive && setPicked(index)}
                    onClick={() => run(item)}
                    className={`cursor-pointer rounded-sm transition-colors duration-75 active:bg-line ${isActive ? "bg-hover" : ""}`}
                  >
                    <div className="flex min-h-11 items-center gap-3 px-3 py-2">
                      {item.color ? (
                        <span className="mx-[3px] size-2.5 shrink-0 rounded-[2px]" style={{ background: item.color }} />
                      ) : (
                        <Icon name={copied ? "check" : item.icon} className={isActive ? "" : "text-muted"} />
                      )}
                      <span className="min-w-0 flex-1 leading-snug">{copied ? "Email copied" : item.title}</span>
                      {item.hint && <span className="truncate text-sm text-muted">{item.hint}</span>}
                    </div>
                    <AnimatePresence initial={false}>
                      {isAnswered && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[56ch] pr-4 pb-4 pl-10 text-text">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
          {!flat.length && (
            <p className="px-3 py-10 text-center text-muted">
              Nothing matches “{query.trim()}”. Try “Vector”, “Next.js” or “internship”.
            </p>
          )}
        </div>

        <p role="status" className={copy === "failed" ? "border-t border-line px-5 py-3 text-sm" : "sr-only"}>
          {copy ? status[copy] : (answer ?? (query && `${flat.length} results`))}
        </p>

        <div className="hidden shrink-0 gap-5 border-t border-line px-5 py-3 text-sm text-muted sm:flex">
          <span>↑ ↓ to move</span>
          <span>Enter to choose</span>
          <span>Esc to close</span>
        </div>
      </motion.div>
    </dialog>
  );
}

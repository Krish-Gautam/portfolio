"use client";

import { useState } from "react";
import { projects, projectsUsing, stack } from "@/content";

/** Either a skill or a project. Pointing at one previews it, choosing it keeps it. */
type Pick = { skill: string } | { project: string } | null;

const same = (a: Pick, b: Pick) => JSON.stringify(a) === JSON.stringify(b);
const list = new Intl.ListFormat("en");

export function Stack() {
  const [kept, setKept] = useState<Pick>(null);
  const [pointed, setPointed] = useState<Pick>(null);
  const shown = pointed ?? kept;
  const skill = shown && "skill" in shown ? shown.skill : undefined;
  const project = projects.find((p) => shown && "project" in shown && p.id === shown.project);
  const users = skill ? projectsUsing(skill) : [];

  const controls = (pick: Pick) => ({
    type: "button" as const,
    "aria-pressed": same(kept, pick),
    onClick: () => {
      setKept(same(kept, pick) ? null : pick);
      setPointed(null);
    },
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setPointed(pick),
    onPointerLeave: () => setPointed(null),
    onFocus: (e: React.FocusEvent) => e.target.matches(":focus-visible") && setPointed(pick),
    onBlur: () => setPointed(null),
  });

  const message = skill
    ? users.length
      ? `${skill}: used in ${list.format(users.map((p) => p.name))}.`
      : `${skill}: part of what I build with, outside these three projects.`
    : project
      ? `Highlighted: what ${project.name} is built with.`
      : "Pick a skill to see where I used it, or a project to see what it is built with.";

  return (
    <section id="stack" className="page pt-20 pb-20 md:pt-28 md:pb-28">
      <h2 className="heading">{stack.heading}</h2>

      <div className="sticky top-16 z-5 mt-8 border-b border-line bg-bg py-4 md:mt-12">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {projects.map((p) => {
            const lit = users.includes(p) || project === p;
            return (
              <button
                key={p.id}
                {...controls({ project: p.id })}
                style={{ "--accent": p.color } as React.CSSProperties}
                className={`flex h-11 items-center gap-2 rounded-md border px-3 text-[15px] font-medium transition-colors hover:bg-raised active:bg-hover sm:gap-2.5 sm:px-4 sm:text-base ${
                  lit ? "border-(--accent) bg-raised" : `border-line-strong ${shown ? "text-dim" : ""}`
                }`}
              >
                <span className={`size-2.5 rounded-[2px] transition-colors ${lit ? "bg-(--accent)" : "bg-line-strong"}`} />
                {p.name}
              </button>
            );
          })}
        </div>
        <p role="status" className="mt-3 min-h-[3.1em] text-[15px] text-muted sm:min-h-0">
          {message}
        </p>
      </div>

      <dl style={project && ({ "--accent": project.color } as React.CSSProperties)}>
        {stack.groups.map((group) => (
          <div key={group.name} className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-8 md:py-9">
            <dt className="text-lg text-muted md:col-span-3 md:pt-2">{group.name}</dt>
            <dd className="-mx-2 flex flex-wrap gap-x-1 gap-y-1 md:col-span-9 md:gap-x-4">
              {group.items.map((item) => {
                const lit = item === skill || (project && projectsUsing(item).includes(project));
                return (
                  <button
                    key={item}
                    {...controls({ skill: item })}
                    className={`min-h-11 rounded-sm px-2 text-[25px] leading-tight font-medium tracking-tight transition-colors active:bg-hover aria-pressed:bg-raised md:text-[38px] ${
                      shown && !lit ? "text-dim" : project ? "text-(--accent)" : ""
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

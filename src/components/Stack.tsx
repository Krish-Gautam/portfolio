"use client";

import { useEffect, useRef, useState } from "react";
import { projects, projectsUsing, stack } from "@/content";
import { trace } from "@/lib/trace";

/** Either a skill or a project. Pointing at one previews it, choosing it keeps it. */
type Pick = { skill: string } | { project: string } | null;

const same = (a: Pick, b: Pick) => JSON.stringify(a) === JSON.stringify(b);
const wires = stack.groups.flatMap(({ items }) =>
  items.flatMap((skill) => projectsUsing(skill).map((project) => ({ skill, project, lane: projects.indexOf(project) }))),
);

/** Routes each wire: out of the skill, down the gutter beside its column, along the bus, into the project. */
function route(board: HTMLElement) {
  const origin = board.getBoundingClientRect();
  const boxes = (kind: "pad" | "project") =>
    new Map(
      Array.from(board.querySelectorAll<HTMLElement>(`[data-${kind}]`), (el) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        return [el.dataset[kind], { left: left - origin.left, top: top - origin.top, width, height }];
      }),
    );
  const pads = boxes("pad");
  const ends = boxes("project");
  return wires.map(({ skill, project, lane }) => {
    const pad = pads.get(skill)!;
    const end = ends.get(project.id)!;
    const y = pad.top + pad.height / 2 + (lane - 1) * 3;
    const gutter = pad.left - 24 + lane * 7;
    const bus = end.top - 40 + lane * 10;
    const x = end.left + end.width / 2;
    return trace([[pad.left, y], [gutter, y], [gutter, bus], [x, bus], [x, end.top]]);
  });
}

const list = new Intl.ListFormat("en");

export function Stack() {
  const [kept, setKept] = useState<Pick>(null);
  const [pointed, setPointed] = useState<Pick>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const board = useRef<HTMLDivElement>(null);
  const shown = pointed ?? kept;
  const skill = shown && "skill" in shown ? shown.skill : undefined;
  const project = projects.find((p) => shown && "project" in shown && p.id === shown.project);
  const users = skill ? projectsUsing(skill) : [];

  useEffect(() => {
    const resizer = new ResizeObserver(() => setPaths(route(board.current!)));
    resizer.observe(board.current!);
    return () => resizer.disconnect();
  }, []);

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
      ? <>{skill}: used in {list.formatToParts(users.map((p) => p.name)).map(({ type, value }, i) =>
          type === "element" ? (
            <a key={i} href={`#${users.find((p) => p.name === value)!.id}`} className="rounded-sm text-text underline decoration-line-strong underline-offset-4 hover:decoration-text">
              {value}
            </a>
          ) : (
            value
          ),
        )}.</>
      : `${skill}: part of what I build with, outside these three projects.`
    : project
      ? <>Highlighted: what {project.name} is built with. <a href={`#${project.id}`} className="rounded-sm text-text underline decoration-line-strong underline-offset-4 hover:decoration-text">See the project</a></>
      : "Pick a skill to see where I used it, or a project to see what it is built with.";

  return (
    <section id="stack" className="page py-8 md:py-12">
      <h2 className="heading">{stack.heading}</h2>
      <p role="status" className="sticky top-16 z-5 min-h-[4.6em] bg-bg pt-3 pb-3 text-muted sm:min-h-0">
        {message}
      </p>

      <div ref={board} className="relative mt-3 md:mt-6">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible fill-none">
          {paths.map((d, i) => (
            <path key={i} d={d} className="stroke-line-strong" />
          ))}
          {/* Drawn last, so lit wires sit on top. */}
          {paths.map((d, i) => {
            const wire = wires[i];
            return (
              (wire.skill === skill || wire.project === project) && (
                <path key={`${wire.skill} ${wire.project.id}`} d={d} pathLength={1} stroke={wire.project.color} strokeWidth={1.5} className="wire" />
              )
            );
          })}
        </svg>

        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {stack.groups.map((group) => (
            <div key={group.name} className="pl-7">
              <h3 className="mb-2 text-muted">{group.name}</h3>
              <ul>
                {group.items.map((item) => {
                  const users = projectsUsing(item);
                  const lit = item === skill || (project && users.includes(project));
                  return (
                    <li key={item}>
                      <button
                        {...controls({ skill: item })}
                        style={{ "--accent": (project ?? users[0])?.color } as React.CSSProperties}
                        className={`group flex min-h-11 w-full items-center gap-3 rounded-sm text-left text-[17px] font-medium transition-colors hover:text-text active:text-muted md:text-xl ${
                          shown && !lit ? "text-dim" : ""
                        }`}
                      >
                        <span
                          data-pad={item}
                          className={`size-3 shrink-0 rounded-[3px] border transition-colors ${
                            lit ? "border-(--accent) bg-(--accent)" : "border-line-strong bg-bg group-hover:border-muted"
                          }`}
                        />
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-3 gap-2 sm:gap-6">
          {projects.map((p) => {
            const lit = users.includes(p) || project === p;
            return (
              <button
                key={p.id}
                data-project={p.id}
                {...controls({ project: p.id })}
                style={{ "--accent": p.color } as React.CSSProperties}
                className={`flex min-h-16 items-center justify-center gap-2.5 rounded-md border px-2 text-[15px] leading-tight font-medium transition-colors hover:bg-raised active:bg-hover sm:text-lg ${
                  lit ? "border-(--accent) bg-raised" : `border-line-strong bg-bg ${shown ? "text-dim" : ""}`
                }`}
              >
                <span className={`hidden size-3 shrink-0 rounded-[3px] transition-colors sm:block ${lit ? "bg-(--accent)" : "bg-line-strong"}`} />
                {p.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

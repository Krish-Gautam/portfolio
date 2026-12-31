"use client";

import { Exploded, Rebuild, Terminal } from "@lucasmarkes/hairline/react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import biscriptShot from "@/assets/biscript.webp";
import vectorShot from "@/assets/vector.png";
import { projects, type Project } from "@/content";
import { ButtonLink } from "./Button";
import { CodeDemo } from "./CodeDemo";
import { Icon } from "./Icon";
import { PlanDemo } from "./PlanDemo";
import { SiteDemo } from "./SiteDemo";

const HEADER = 64;
// Matches the `stage` variant in globals.css: the preview is pinned and swaps in place. Smaller screens get plain sections.
const STAGE = "(min-width: 1024px) and (min-height: 680px)";
const sizes = "(min-width: 1440px) 752px, (min-width: 1024px) 54vw, 95vw";
const accent = (p: Project) => ({ "--accent": p.color }) as React.CSSProperties;

/** `matte` is the page's own background, for when a short window leaves room at the sides. */
function Shot({ id, src, alt, matte }: { id: Project["id"]; src: typeof vectorShot; alt: string; matte: string }) {
  return (
    <a
      href={projects.find((p) => p.id === id)!.href}
      target="_blank"
      rel="noreferrer"
      className={`group relative block aspect-[16/10] min-h-0 overflow-hidden border-b border-line -outline-offset-2 ${matte}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025]" />
      <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-md bg-bg px-3 py-2 text-sm font-medium transition-colors group-hover:bg-(--accent) group-hover:text-bg">
        Visit site <Icon name="out" />
      </span>
    </a>
  );
}

const previews: Record<Project["id"], React.ReactNode> = {
  vector: (
    <>
      <Shot
        id="vector"
        src={vectorShot}
        matte="bg-white"
        alt="The Vector home page: “Say the goal. See every day between here and there.” above a stepped path from day 1 to a flag."
      />
      <PlanDemo />
    </>
  ),
  biscript: (
    <>
      <Shot id="biscript" src={biscriptShot} matte="bg-black" alt="The BiScript home page: “Start learning code the fun way” above a desktop with a terminal window." />
      <CodeDemo />
    </>
  ),
  icell: <SiteDemo href={projects.find((p) => p.id === "icell")!.href} sizes={sizes} />,
};

/** A goal that splits into tasks, a terminal, and a web page in layers. */
const figures = { vector: Rebuild, biscript: Terminal, icell: Exploded };

function ProjectFigure({ id, className }: { id: Project["id"]; className: string }) {
  const Figure = figures[id];
  return <Figure aria-hidden="true" className={className} />;
}

function Summary({ project }: { project: Project }) {
  return (
    <>
      {project.body.map((text) => (
        <p key={text} className="mt-3 max-w-[52ch] text-muted first-of-type:mt-0 first-of-type:text-text">
          {text}
        </p>
      ))}
      <div className="mt-6">
        <ButtonLink href={project.href} icon="out" look="accent">
          {project.cta}
        </ButtonLink>
      </div>
    </>
  );
}

function measure(track: HTMLElement) {
  const { top, height } = track.getBoundingClientRect();
  const frame = track.firstElementChild as HTMLElement;
  return { top, step: (height - frame.offsetHeight) / (projects.length - 1) };
}

function scrollToProject(track: HTMLElement, index: number) {
  const { top, step } = measure(track);
  // While the frame is pinned nothing visible has to travel, so the swap is immediate.
  const pinned = top <= HEADER && top >= HEADER - step * (projects.length - 1);
  window.scrollTo({ top: window.scrollY + top - HEADER + index * step, behavior: pinned ? "instant" : "auto" });
}

export function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const stage = matchMedia(STAGE);
    const onScroll = () => {
      if (!stage.matches) return;
      const { top, step } = measure(track.current!);
      setActive(Math.min(projects.length - 1, Math.max(0, Math.round((HEADER - top) / step))));
    };
    // All previews share one place on the page, so a link to one has to scroll to its step.
    const onHash = () => {
      const index = projects.findIndex((p) => `#${p.id}` === location.hash);
      if (stage.matches && index >= 0) scrollToProject(track.current!, index);
    };
    onHash();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <section id="projects" className="page py-8 md:py-12 stage:pb-4">
      <h2 className="heading">Projects</h2>
      <div ref={track} className="mt-6 stage:mt-2 stage:h-[calc(240svh-64px)]">
        <div className="stage:sticky stage:top-16 stage:grid stage:h-[min(100svh-64px,850px)] stage:grid-cols-12 stage:gap-8 stage:py-4">
          <div className="hidden stage:col-span-5 stage:flex stage:min-h-0 stage:flex-col stage:pr-10">
            {projects.map((project, i) => {
              const open = i === active;
              return (
                <div key={project.id} style={accent(project)} className="border-t border-line last:border-b">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => scrollToProject(track.current!, i)}
                      className={`flex w-full items-center gap-4 py-5 text-left text-2xl leading-tight font-medium tracking-tight transition-colors hover:text-text active:text-(--accent) ${open ? "" : "text-muted"}`}
                    >
                      <span className={`size-3 rounded-[3px] transition-colors duration-250 ${open ? "bg-(--accent)" : "bg-line-strong"}`} />
                      {project.name}
                    </button>
                  </h3>
                  <motion.div
                    initial={false}
                    animate={open ? { height: "auto", opacity: 1, visibility: "visible" } : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }}
                    transition={{ duration: 0.25, ease: "easeOut", visibility: { duration: 0 } }}
                    className="-mx-1 overflow-hidden"
                  >
                    <div className="px-1 pb-7">
                      <Summary project={project} />
                    </div>
                  </motion.div>
                </div>
              );
            })}
            {/* Only when the window is tall enough to leave room under the list. */}
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              style={accent(projects[active])}
              className="hidden min-h-0 flex-1 items-end justify-center [@media(height>=840px)]:flex"
            >
              <ProjectFigure id={projects[active].id} className="h-full max-h-[360px]" />
            </motion.div>
          </div>

          <div className="relative grid gap-12 stage:col-span-7 stage:block">
            {projects.map((project, i) => (
              <article
                key={project.id}
                id={project.id}
                aria-label={project.name}
                style={accent(project)}
                className={`min-w-0 transition-[opacity,translate,visibility] duration-350 ease-out stage:absolute stage:inset-0 stage:flex stage:flex-col ${
                  i === active ? "" : `stage:invisible stage:opacity-0 ${i < active ? "stage:-translate-y-4" : "stage:translate-y-4"}`
                }`}
              >
                <div className="mb-8 border-t border-line-strong pt-6 stage:hidden">
                  <h3 className="mb-4 flex items-center gap-3 text-2xl leading-tight font-medium tracking-tight">
                    <span className="size-3 rounded-[3px] bg-(--accent)" />
                    {project.name}
                  </h3>
                  <ProjectFigure id={project.id} className="mx-auto -mt-8 -mb-6 w-full max-w-[420px]" />
                  <Summary project={project} />
                </div>
                <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-line bg-raised">{previews[project.id]}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

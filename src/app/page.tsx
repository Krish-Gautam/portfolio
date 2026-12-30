import Image from "next/image";
import vectorShot from "@/assets/vector.png";
import { ButtonLink } from "@/components/Button";
import { CommandMenu } from "@/components/CommandMenu";
import { DotGrid } from "@/components/DotGrid";
import { Icon } from "@/components/Icon";
import { PlanDemo } from "@/components/PlanDemo";
import { CommandBar, HeaderSearch } from "@/components/SearchButtons";
import { email, intro, links, name, projects } from "@/content";

const navLink = "rounded-sm py-1.5 text-muted transition-colors hover:text-text active:text-muted";

export default function Home() {
  const [vector, ...others] = projects;
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="page flex h-16 items-center justify-between">
          <a href="#top" className="rounded-sm py-1.5 font-medium">
            {name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-7 text-[15px]">
            <a href="#projects" className={`${navLink} max-sm:hidden`}>Projects</a>
            <a href={links.github} target="_blank" rel="noreferrer" className={`${navLink} max-sm:hidden`}>GitHub</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className={`${navLink} max-sm:hidden`}>LinkedIn</a>
            <HeaderSearch />
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="relative isolate flex min-h-[calc(100svh-65px)] flex-col justify-end overflow-hidden pt-24">
          <DotGrid />
          <div className="page pb-8 sm:pb-10">
            <h1 className="-ml-[.055em] text-[clamp(76px,25.5vw,150px)] leading-[.86] font-semibold tracking-[-.022em] md:text-[min(15.2vw,220px)] md:whitespace-nowrap">
              {name}
            </h1>
            <div className="mt-8 grid gap-7 md:mt-12 md:grid-cols-12 md:items-end">
              <p className="text-[21px] leading-snug text-balance text-muted md:col-span-7 md:text-[28px]">
                {intro.line} <span className="text-text">{intro.goal}</span>
              </p>
              <div className="grid grid-cols-2 gap-3 md:col-span-5 md:flex md:justify-end">
                <ButtonLink href="#projects" icon="down" look="solid">See projects</ButtonLink>
                <ButtonLink href={`mailto:${email}`} icon="out" look="outline">Email me</ButtonLink>
              </div>
            </div>
            <div className="mt-8 md:mt-12">
              <CommandBar />
            </div>
          </div>
        </section>

        <section id="projects" className="page -scroll-mt-12 pt-20 pb-24 md:pt-28 md:pb-40" style={{ "--accent": vector.color } as React.CSSProperties}>
          <h2 className="text-[clamp(48px,7vw,96px)] leading-none font-semibold tracking-[-.045em]">Projects</h2>
          <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-8">
            <div className="max-lg:contents lg:col-span-5 lg:pr-10">
              <div className="max-lg:contents lg:sticky lg:top-20">
                <div className="border-t border-line-strong pt-6 lg:pb-8">
                  <h3 className="flex items-center gap-3 text-[32px] leading-tight font-medium tracking-tight">
                    <span className="size-3 rounded-[3px] bg-(--accent)" />
                    {vector.name}
                  </h3>
                  {vector.body.map((text) => (
                    <p key={text} className="mt-4 text-muted first-of-type:text-text">{text}</p>
                  ))}
                  <p className="mt-4 text-[15px] text-muted">{vector.tech.join(", ")}</p>
                  <div className="mt-6">
                    <ButtonLink href={vector.href} icon="out" look="accent">{vector.cta}</ButtonLink>
                  </div>
                </div>
                <div className="max-lg:order-last">
                {others.map((project) => (
                  <a
                    key={project.id}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{ "--accent": project.color } as React.CSSProperties}
                    className="group flex items-center justify-between border-t border-line py-5 text-2xl font-medium tracking-tight text-muted transition-colors last:border-b hover:text-text active:bg-raised"
                  >
                    {project.name}
                    <Icon name="out" className="transition-colors group-hover:text-(--accent)" />
                  </a>
                ))}
                </div>
              </div>
            </div>
            <div id="vector" className="overflow-hidden rounded-lg border border-line bg-raised lg:col-span-7">
              <Image
                src={vectorShot}
                alt="The Vector home page: “Say the goal. See every day between here and there.” above a stepped path from day 1 to a flag."
                sizes="(min-width: 1440px) 752px, (min-width: 1024px) 54vw, 95vw"
                className="border-b border-line"
              />
              <PlanDemo />
            </div>
          </div>
        </section>
      </main>
      <CommandMenu />
    </>
  );
}

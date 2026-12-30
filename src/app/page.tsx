import { About } from "@/components/About";
import { ButtonLink } from "@/components/Button";
import { CommandMenu } from "@/components/CommandMenu";
import { Contact } from "@/components/Contact";
import { DotGrid } from "@/components/DotGrid";
import { Projects } from "@/components/Projects";
import { Questions } from "@/components/Questions";
import { CommandBar, HeaderSearch } from "@/components/SearchButtons";
import { Stack } from "@/components/Stack";
import { contact, intro, links, name } from "@/content";

const navLink = "rounded-sm py-1.5 text-muted transition-colors hover:text-text active:text-muted max-sm:hidden";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="page flex h-[63px] items-center justify-between">
          <a href="#top" className="rounded-sm py-1.5 font-medium">
            {name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-7 text-[15px]">
            <a href="#stack" className={navLink}>Tech stack</a>
            <a href="#projects" className={navLink}>Projects</a>
            <a href="#contact" className={navLink}>Contact</a>
            <a href={links.github} target="_blank" rel="noreferrer" className={navLink}>GitHub</a>
            <HeaderSearch />
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="relative isolate flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden pt-24">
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
                <ButtonLink href="#contact" icon="down" look="outline">Contact me</ButtonLink>
              </div>
            </div>
            <div className="mt-8 md:mt-12">
              <CommandBar />
            </div>
          </div>
        </section>
        <About />
        <Stack />
        <Projects />
        <Questions />
        <Contact />
      </main>
      <footer className="page">
        <p className="border-t border-line py-12 text-[24px] leading-snug text-balance md:py-20 md:text-[34px]">{contact.thanks}</p>
      </footer>
      <CommandMenu />
    </>
  );
}

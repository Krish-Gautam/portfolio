import { Terrain } from "@lucasmarkes/hairline/react";
import { About } from "@/components/About";
import { ButtonLink } from "@/components/Button";
import { CommandMenu } from "@/components/CommandMenu";
import { Contact } from "@/components/Contact";
import { HeroPointer } from "@/components/HeroPointer";
import { NavLinks } from "@/components/NavLinks";
import { Projects } from "@/components/Projects";
import { Questions } from "@/components/Questions";
import { HeaderSearch } from "@/components/SearchButtons";
import { SocialLinks } from "@/components/SocialLinks";
import { Stack } from "@/components/Stack";
import krish from "@/assets/krish-hero.png";
import { contact, intro, name, stack } from "@/content";

export default function Home() {
  return (
    <>
      <header className="site-header sticky top-0 z-10 border-b border-line bg-bg">
        <div className="page flex h-[63px] items-center justify-between">
          <a href="#top" className="rounded-sm py-1.5 font-medium">
            {name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-7 text-[15px]">
            <NavLinks />
            <HeaderSearch />
          </nav>
        </div>
      </header>

      <main>
        <section id="top" className="-mt-16">
          <div className="hero relative isolate flex min-h-[max(760px,96svh)] md:min-h-[max(640px,88svh)] flex-col justify-end overflow-hidden border-b border-line pt-24">
            <HeroPointer />
            <Terrain aria-hidden="true" intensity={0.7} className="hero-lines" />
            {/* Plain img: next/image would re-encode the photo. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={krish.src} alt={`Portrait of ${name}`} width={1484} height={2006} fetchPriority="high" className="hero-photo" />
            <div className="hero-text page relative z-2 pb-7 md:pb-10">
              <div className="grid gap-6 md:grid-cols-12 md:items-end">
                <h1 className="font-semibold md:col-span-8">
                  <span className="block text-xl leading-snug font-medium md:text-2xl">{intro.greeting}</span>{" "}
                  <span className="-ml-[.05em] block text-[clamp(48px,14vw,68px)] leading-none tracking-[-.03em] md:text-[clamp(56px,6.6vw,96px)]">
                    {name}
                  </span>
                </h1>
                <div className="md:col-span-4 lg:w-[340px] lg:justify-self-end">
                  <figure>
                    <blockquote className="text-xl leading-tight font-medium text-balance md:text-[22px]">“{intro.quote.text}”</blockquote>
                    <figcaption className="mt-3">{intro.quote.by}</figcaption>
                  </figure>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href="#contact" icon="down" look="pill">Contact me</ButtonLink>
                    <ButtonLink href="#projects" icon="down" look="clear">See projects</ButtonLink>
                  </div>
                </div>
              </div>
              <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 md:mt-14 md:grid-cols-4">
                {stack.groups.map((group, i) => (
                  <li key={group.name}>
                    <a href="#stack" className="group flex min-h-11 flex-col justify-center rounded-sm">
                      <span className="text-sm text-glow">0{i + 1}</span>
                      <span className="underline-offset-4 group-hover:underline group-active:text-text/80">{group.name}</span>
                    </a>
                  </li>
                ))}
              </ol>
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
        <div className="flex flex-col items-start gap-6 border-t border-line pt-8 pb-24 md:flex-row md:items-center md:justify-between md:py-10">
          <p className="max-w-[34ch] text-[22px] leading-snug font-medium text-balance md:text-[28px]">{contact.thanks}</p>
          <ButtonLink href="#top" icon="up" look="outline">Back to top</ButtonLink>
        </div>
      </footer>
      <SocialLinks />
      <CommandMenu />
    </>
  );
}

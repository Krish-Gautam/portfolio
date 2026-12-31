import { links } from "@/content";
import { Icon } from "./Icon";

const socials = [
  { icon: "github", label: "GitHub", href: links.github },
  { icon: "linkedin", label: "LinkedIn", href: links.linkedin },
  { icon: "instagram", label: "Instagram", href: links.instagram },
] as const;

/**
 * Nodes joined by wires, like the tech stack board. In the empty right margin on wide screens, where pointing at one
 * draws a wire out to its name, and in the bottom corner where there is no margin.
 */
export function SocialLinks() {
  return (
    <nav
      aria-label="Social links"
      className="fixed right-3 bottom-3 z-10 flex gap-2 xl:top-1/2 xl:right-1.5 xl:bottom-auto xl:-translate-y-1/2 xl:flex-col xl:gap-5"
    >
      {socials.map(({ icon, label, href }) => (
        <a
          key={icon}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="group relative grid size-11 place-items-center rounded-md border border-line-strong bg-bg transition-colors not-last:after:absolute not-last:after:top-1/2 not-last:after:left-full not-last:after:h-px not-last:after:w-2 not-last:after:bg-line-strong hover:border-orange hover:text-orange focus-visible:border-orange focus-visible:text-orange active:bg-orange active:text-bg xl:not-last:after:top-full xl:not-last:after:left-1/2 xl:not-last:after:h-5 xl:not-last:after:w-px"
        >
          <Icon name={icon} className="size-[18px]" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full hidden items-center text-[15px] text-text opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 xl:flex"
          >
            <span className="rounded-md border border-orange bg-bg px-3 py-1.5">{label}</span>
            <span className="h-px w-5 origin-right scale-x-0 bg-orange transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
          </span>
        </a>
      ))}
    </nav>
  );
}

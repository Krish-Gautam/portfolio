import { links } from "@/content";
import { Icon } from "./Icon";

const socials = [
  { icon: "github", label: "GitHub", href: links.github },
  { icon: "linkedin", label: "LinkedIn", href: links.linkedin },
  { icon: "instagram", label: "Instagram", href: links.instagram },
] as const;

/** Sits in the empty right margin on wide screens, and in the bottom corner where there is no margin. */
export function SocialLinks() {
  return (
    <nav
      aria-label="Social links"
      className="fixed right-3 bottom-3 z-10 flex rounded-full border border-line-strong bg-raised xl:top-1/2 xl:right-1.5 xl:bottom-auto xl:-translate-y-1/2 xl:flex-col"
    >
      {socials.map(({ icon, label, href }) => (
        <a
          key={icon}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="grid size-11 place-items-center rounded-full transition-colors hover:bg-orange hover:text-bg active:bg-orange-bright active:text-bg"
        >
          <Icon name={icon} className="size-[18px]" />
        </a>
      ))}
    </nav>
  );
}

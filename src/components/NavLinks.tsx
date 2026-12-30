"use client";

import { useEffect, useState } from "react";

const links = [
  ["about", "About"],
  ["stack", "Tech stack"],
  ["projects", "Projects"],
  ["questions", "Questions"],
  ["contact", "Contact"],
];

export function NavLinks() {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = links.filter(([id]) => document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.45);
      setActive((atEnd ? links : passed).at(-1)?.[0]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return links.map(([id, label]) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? "location" : undefined}
      className="rounded-sm py-1.5 decoration-2 underline-offset-[6px] hover:underline active:text-text/80 aria-[current]:underline aria-[current]:decoration-orange max-md:hidden"
    >
      {label}
    </a>
  ));
}

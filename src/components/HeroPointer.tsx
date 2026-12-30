"use client";

import { useEffect, useRef } from "react";

/** Lets the hero glow and photo lean towards the mouse. CSS eases the values, so there is no loop here. */
export function HeroPointer() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = ref.current!.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still.matches) return;
      const box = hero.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      // The glow stays near the head, so the text never ends up on bright orange.
      hero.style.setProperty("--glow-x", `${55 + x * 12}%`);
      hero.style.setProperty("--glow-y", `${35 + y * 20}%`);
      hero.style.setProperty("--lean", `${x * 18}px`);
    };
    const leave = () => ["--glow-x", "--glow-y", "--lean"].forEach((p) => hero.style.removeProperty(p));
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={ref} hidden />;
}

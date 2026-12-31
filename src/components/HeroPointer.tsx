"use client";

import { useEffect, useRef } from "react";

/** Lets the hero photo lean towards the mouse. CSS eases the value, so there is no loop here. */
export function HeroPointer() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = ref.current!.parentElement!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still.matches) return;
      const box = hero.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      hero.style.setProperty("--lean", `${x * 18}px`);
    };
    const leave = () => hero.style.removeProperty("--lean");
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <span ref={ref} hidden />;
}

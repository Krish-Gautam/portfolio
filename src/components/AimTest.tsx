"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const TARGETS = 10;

type Target = { x: number; y: number };

export function AimTest() {
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");
  const [target, setTarget] = useState<Target>();
  const [times, setTimes] = useState<number[]>([]);
  const shownAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  // A short random wait, so it measures a reaction and not a rhythm.
  const next = () => {
    setTarget(undefined);
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        shownAt.current = performance.now();
        setTarget({ x: 10 + Math.random() * 80, y: 14 + Math.random() * 72 });
      },
      350 + Math.random() * 650,
    );
  };

  const begin = () => {
    setTimes([]);
    setState("playing");
    next();
  };

  const hit = () => {
    const all = [...times, performance.now() - shownAt.current];
    setTimes(all);
    if (all.length < TARGETS) return next();
    setTarget(undefined);
    setState("done");
  };

  const average = Math.round(times.reduce((a, b) => a + b, 0) / times.length);

  return (
    <div className="relative min-h-[300px] flex-1 touch-manipulation overflow-hidden rounded-md border border-line bg-bg select-none">
      {state === "playing" ? (
        <>
          <p className="absolute top-3 left-4 text-sm text-muted tabular-nums">
            {times.length} of {TARGETS}
          </p>
          {target && (
            <button
              key={times.length}
              type="button"
              aria-label="Target"
              // Lets a keyboard player answer with Enter or Space.
              ref={(el) => el?.focus({ preventScroll: true })}
              onPointerDown={hit}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !e.repeat && (e.preventDefault(), hit())}
              style={{ left: `${target.x}%`, top: `${target.y}%` }}
              className="absolute grid size-13 -translate-1/2 place-items-center rounded-full border-2 border-text transition-colors hover:bg-hover"
            >
              <span className="size-4 rounded-full bg-text" />
            </button>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
          <div role="status">
            {state === "done" ? (
              <>
                <p className="text-6xl font-semibold tracking-tight tabular-nums">
                  {average}
                  <span className="ml-2 text-xl font-normal tracking-normal text-muted">ms</span>
                </p>
                <p className="mt-2 text-muted">Your average reaction time over {TARGETS} targets.</p>
              </>
            ) : (
              <p className="max-w-[30ch] text-muted">Hit {TARGETS} targets as fast as you can. I’ll show your average reaction time.</p>
            )}
          </div>
          <motion.button
            type="button"
            onClick={begin}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 700, damping: 30 }}
            className="h-12 rounded-md bg-text px-6 font-medium text-bg transition-colors hover:bg-white active:bg-muted"
          >
            {state === "done" ? "Try again" : "Start"}
          </motion.button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { createScene } from "./world";

export function Scene() {
  const sky = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  useEffect(() => createScene(sky.current!, front.current!), []);
  return (
    <>
      <div ref={sky} className="scene sky" aria-hidden="true" />
      <div ref={front} className="scene front" aria-hidden="true" />
    </>
  );
}

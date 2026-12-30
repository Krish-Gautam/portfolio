import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { DotGrid } from "@/components/DotGrid";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden">
      <DotGrid />
      <div className="page pb-12 sm:pb-16">
        <h1 className="text-[clamp(56px,11vw,160px)] leading-[.92] font-semibold tracking-[-.03em] text-balance">This page doesn’t exist</h1>
        <p className="mt-8 mb-8 text-[21px] text-muted md:text-[28px]">The link may be old or mistyped. Everything is on one page.</p>
        <ButtonLink href="/" icon="section" look="solid">Go to my portfolio</ButtonLink>
      </div>
    </main>
  );
}

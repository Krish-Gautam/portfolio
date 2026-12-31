import { Plug } from "@lucasmarkes/hairline/react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-end">
      <Plug aria-hidden="true" className="mx-auto w-full max-w-[720px]" />
      <div className="page pb-12 sm:pb-16">
        <h1 className="text-[clamp(40px,6.6vw,96px)] leading-none font-semibold tracking-[-.03em] text-balance">This page doesn’t exist</h1>
        <p className="mt-5 mb-8 text-lg text-muted md:text-xl">The link may be old or mistyped. Everything is on one page.</p>
        <ButtonLink href="/" icon="section" look="solid">Go to my portfolio</ButtonLink>
      </div>
    </main>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import events from "@/assets/icell-events.webp";
import home from "@/assets/icell-home.webp";
import newsletter from "@/assets/icell-newsletter.webp";
import { Icon } from "./Icon";
import { TabList, useTabs } from "./Tabs";

const pages = [
  { name: "Home", path: "", image: home, alt: "The Innovation Cell home page, with a light bulb logo and the line “Engineering the future”." },
  { name: "Events", path: "events", image: events, alt: "The events page, headed “Where ideas become impact”." },
  { name: "Newsletter", path: "newsletter", image: newsletter, alt: "The newsletter library, with a grid of past issues." },
];

export function SiteDemo({ href, sizes }: { href: string; sizes: string }) {
  const [index, setIndex] = useState(0);
  const { id, panel } = useTabs(index);
  const { path, image, alt } = pages[index];
  const url = href + path;

  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center justify-between border-b border-line px-1 sm:px-4">
        <TabList id={id} label="Pages of the site" names={pages.map((p) => p.name)} index={index} onPick={setIndex} />
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-11 min-w-0 items-center gap-2 px-3 text-sm text-muted transition-colors hover:text-text active:text-(--accent) sm:px-0"
        >
          <span className="truncate">{url.replace("https://", "").replace(/\/$/, "")}</span>
          <Icon name="out" />
        </a>
      </div>
      <div {...panel} className="relative aspect-[16/10] min-h-0 overflow-hidden bg-black">
        <AnimatePresence initial={false}>
          <motion.div
            key={path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image src={image} alt={alt} fill sizes={sizes} className="object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="shrink-0 border-t border-line px-5 py-4 text-[15px] text-muted sm:px-8">
        <span className="text-text">A team project that I led.</span> These are real pages of the site.
      </p>
      {/* The other pages fill the pinned frame, when it is tall enough. */}
      <div className="hidden shrink-0 grid-cols-2 gap-4 border-t border-line p-4 stage:[@media(height>=840px)]:grid">
        {pages.map(
          (page, i) =>
            i !== index && (
              <button
                key={page.name}
                type="button"
                aria-label={`Show the ${page.name} page`}
                onClick={() => setIndex(i)}
                className="relative aspect-[16/10] overflow-hidden rounded-sm border border-line-strong transition-colors hover:border-(--accent) active:border-text"
              >
                <Image src={page.image} alt="" fill sizes="360px" className="object-cover object-top" />
              </button>
            ),
        )}
      </div>
    </>
  );
}

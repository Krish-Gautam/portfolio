"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { contact, email, links } from "@/content";
import { copyText } from "@/lib/copy";
import { ButtonLink } from "./Button";
import { Icon } from "./Icon";

export function Contact() {
  const [copy, setCopy] = useState<"done" | "failed">();

  return (
    <section id="contact" className="page flex min-h-[calc(100svh-65px)] flex-col justify-end pt-24 pb-8 sm:pb-12">
      <h2 className="-ml-[.04em] text-[clamp(60px,14.6vw,210px)] leading-[.9] font-semibold tracking-[-.03em]">{contact.heading}</h2>
      <div className="mt-10 flex flex-col gap-3 md:mt-16 md:flex-row">
        <motion.button
          type="button"
          onClick={async () => {
            setCopy(await copyText(email));
            setTimeout(() => setCopy(undefined), 4000);
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
          className="flex h-16 items-center md:flex-1 justify-between gap-4 rounded-lg bg-text px-5 text-lg font-medium text-bg transition-colors hover:bg-white active:bg-muted sm:px-6 md:h-[72px] md:text-2xl"
        >
          <span>{email}</span>
          <span className="flex items-center gap-2.5 text-base">
            <span>{copy === "done" ? "Copied" : "Copy email"}</span>
            <Icon name={copy === "done" ? "check" : "copy"} />
          </span>
        </motion.button>
        <div className="grid grid-cols-2 gap-3 md:flex [&_a]:h-14 md:[&_a]:h-[72px] md:[&_a]:px-7">
          <ButtonLink href={links.linkedin} icon="out" look="outline">LinkedIn</ButtonLink>
          <ButtonLink href={links.github} icon="out" look="outline">GitHub</ButtonLink>
        </div>
      </div>
      <p role="status" className="mt-3 min-h-6 text-[15px] text-muted">
        {copy === "done" && "Email copied. Paste it wherever you write."}
        {copy === "failed" && "Your browser blocked copying. Select the address above, or type it in."}
      </p>
    </section>
  );
}

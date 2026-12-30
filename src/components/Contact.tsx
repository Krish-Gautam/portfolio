"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { contact, email, intro } from "@/content";
import { copyText } from "@/lib/copy";
import { Icon } from "./Icon";

export function Contact() {
  const [copy, setCopy] = useState<"done" | "failed">();

  return (
    <section id="contact" className="page grid gap-8 pt-20 pb-16 md:pt-28 md:pb-24 lg:grid-cols-12 lg:items-center">
      <h2 className="heading lg:col-span-6">{contact.heading}</h2>
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="mb-4 text-muted">{intro.goal}</p>
        <motion.button
          type="button"
          onClick={async () => {
            setCopy(await copyText(email));
            setTimeout(() => setCopy(undefined), 4000);
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
          className="flex h-16 w-full items-center justify-between gap-4 rounded-lg bg-orange px-5 font-medium text-bg transition-colors hover:bg-orange-bright active:bg-glow sm:px-6"
        >
          <span>{email}</span>
          <span className="flex items-center gap-2.5 text-[15px]">
            <span>{copy === "done" ? "Copied" : "Copy email"}</span>
            <Icon name={copy === "done" ? "check" : "copy"} />
          </span>
        </motion.button>
        <p role="status" className="mt-3 min-h-6 text-[15px] text-muted">
          {copy === "done" && "Email copied. Paste it wherever you write."}
          {copy === "failed" && "Your browser blocked copying. Select the address above, or type it in."}
        </p>
      </div>
    </section>
  );
}

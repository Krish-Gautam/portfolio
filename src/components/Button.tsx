"use client";

import * as motion from "motion/react-client";
import { Icon, type IconName } from "./Icon";

const styles = {
  solid: "bg-text text-bg hover:bg-white active:bg-muted",
  outline: "border border-line-strong bg-bg hover:border-muted hover:bg-raised active:bg-hover",
  accent: "border border-line-strong bg-bg hover:border-(--accent) hover:bg-raised active:bg-hover",
};

type Props = { href: string; icon: IconName; look: keyof typeof styles; children: React.ReactNode };

export function ButtonLink({ href, icon, look, children }: Props) {
  return (
    <motion.a
      href={href}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-md px-5 font-medium whitespace-nowrap transition-colors ${styles[look]}`}
      {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
    >
      {children}
      <Icon name={icon} className={look === "accent" ? "text-(--accent)" : ""} />
    </motion.a>
  );
}

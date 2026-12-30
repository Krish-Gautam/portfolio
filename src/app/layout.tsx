import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import { intro, name } from "@/content";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });

export const metadata: Metadata = {
  title: `${name}, full-stack developer`,
  description: `${intro.line} ${intro.goal}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

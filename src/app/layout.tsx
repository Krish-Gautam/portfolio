import type { Metadata } from "next";
import { Baloo_2, Mukta } from "next/font/google";
import { name } from "@/content";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], weight: "800", variable: "--font-baloo" });
const mukta = Mukta({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mukta" });

export const metadata: Metadata = {
  title: `${name}: a day in one page`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${mukta.variable}`}>
      <body>{children}</body>
    </html>
  );
}

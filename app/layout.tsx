import type { Metadata } from "next";
import { BrandCursor } from "./BrandCursor";
import { SiteFooter } from "./SiteFooter";
import "./globals.css";

export const metadata: Metadata = { title: "Archives Apparel — The Art of Everyday Wear", description: "Independent apparel made to stand out without saying too much. Explore Archives tees, hoodies, shorts, and sets.", icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><BrandCursor />{children}<SiteFooter /></body></html>;
}

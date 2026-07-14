import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Women's Voices",
  description: "Community-led support for refugee, asylum-seeking, migrant, and vulnerable women across Manchester."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

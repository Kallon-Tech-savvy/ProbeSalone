import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Probe Salone | Discovering Sierra Leone's Next Generation",
  description: "A premium storytelling platform built to inspire youth leadership, diaspora engagement, and investor confidence in Sierra Leone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(inter.variable, sora.variable, "font-inter antialiased bg-white text-navy")}>
        {children}
      </body>
    </html>
  );
}

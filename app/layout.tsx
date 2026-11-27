import "./globals.css";

import { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import IframeHeight from "@/components/iframe-height";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "B3dHub - Blender Addons",
  description: "B3dHub - Blender Addons",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head />
      <body className={cn(inter.variable, geistMono.variable, "light", "px-4")}>
        <IframeHeight />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import {  IBM_Plex_Serif, Inter, Mona_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const ibmPlexSerif = IBM_Plex_Serif({
  variable:'---font-ibm-plex-serif',
  subsets:['latin'],
  weight: ['400','500','600','700'],
  display:'swap'
})

const monoSans = Mona_Sans({
  variable:'--font-mona-sans',
  subsets:['latin'],
  display:'swap'

})

export const metadata: Metadata = {
  title: "Quantids",
  description: "Learning Beyond School",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", ibmPlexSerif.variable, monoSans.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50"
    >
      <nav className="mx-auto mt-5 flex h-20 w-[92%] max-w-7xl items-center justify-between rounded-[32px] border border-border/60 bg-card/80 px-8 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-white">
            Q
          </div>

          <div>
            <h1 className="font-heading text-xl font-bold text-foreground">
              Quantids
            </h1>

            <p className="text-sm text-muted-foreground">
              Learning Beyond School
            </p>
          </div>
        </Link>

        {/* Nav Links */}
        <div className="hidden items-center gap-10 md:flex">
          {[
            "Programs",
            "How it Works",
            "Parents",
            "About",
          ].map((item) => (
            <Link
              key={item}
              href="/"
              className="text-[15px] font-medium text-foreground/80 transition hover:text-primary"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Button className="rounded-2xl bg-primary px-6 py-6 text-base font-semibold text-white hover:bg-primary/90">
          Login
        </Button>
      </nav>
    </motion.header>
  );
}
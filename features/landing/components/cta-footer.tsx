"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function CTAFooter() {
  return (
    <footer className="px-5 pb-10 pt-28">

      <div className="mx-auto max-w-7xl">

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[48px] bg-primary p-10 text-white md:p-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">

            {/* Left */}
            <div>
              <span className="rounded-full bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-md">
                🚀 Start Learning Today
              </span>

              <h2 className="mt-6 font-heading text-4xl font-bold leading-tight md:text-5xl">
                Help your child
                <br />
                learn beyond school.
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
                Personalized 1:1 and small interactive
                classes designed to help kids grow with
                confidence, curiosity, and future-ready skills.
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-col items-start gap-5 lg:items-end">
              <Button
                size="lg"
                className="rounded-2xl bg-white px-8 py-7 text-base font-semibold text-primary hover:bg-white/90"
              >
                Book Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-sm text-white/70">
                No commitment • Personalized learning
              </p>
            </div>

          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-8 border-t border-border pt-10 lg:flex-row">

          {/* Logo */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-foreground">
              Quantids
            </h3>

            <p className="mt-2 text-muted-foreground">
              Learning Beyond School
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-8 text-sm text-muted-foreground">
            <Link href="/">Programs</Link>
            <Link href="/">How it Works</Link>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground">
            © 2026 Quantids. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}
"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Brain,
  Code2,
  Calculator,
} from "lucide-react";

const Hero = ()=>{
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-flex rounded-full bg-accent px-5 py-2 text-sm font-semibold text-foreground">
              Future Skills for Curious Kids 🚀
            </span>

            <h1 className="font-heading text-5xl font-bold leading-tight text-foreground md:text-7xl">
              Learning
              <span className="text-primary"> Beyond</span>
              <br />
              School.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">
              Personalized 1:1 and small interactive classes
              that make English, Math, Coding, AI, and Financial
              Skills exciting for kids.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button className="rounded-2xl bg-primary px-8 py-7 text-base font-semibold text-white hover:bg-primary/90">
                Book Free Trial
              </Button>

              <Button
                variant="outline"
                className="rounded-2xl px-8 py-7 text-base"
              >
                Explore Programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Subject Tags */}
            <div className="mt-14 flex flex-wrap gap-3">
              {[
                {
                  icon: Brain,
                  label: "English",
                },
                {
                  icon: Calculator,
                  label: "Math",
                },
                {
                  icon: Code2,
                  label: "Coding & AI",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-full bg-card px-5 py-3 shadow-sm border"
                >
                  <item.icon className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-[42px] bg-[#FFE4D6] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <div className="rounded-[36px] bg-card p-8">
              image
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero
"use client";

import { motion } from "motion/react";
import {
  Brain,
  Calculator,
  Code2,
  Sparkles,
  Landmark,
} from "lucide-react";

const programs = [
  {
    title: "English",
    description:
      "Build communication, confidence, and creativity.",
    icon: Brain,
    color: "bg-[#E6F8F7]",
  },
  {
    title: "Math",
    description:
      "Develop strong problem-solving and logical thinking.",
    icon: Calculator,
    color: "bg-[#FFF4D6]",
  },
  {
    title: "Coding",
    description:
      "Learn by building games, apps, and creative projects.",
    icon: Code2,
    color: "bg-[#FFE4D6]",
  },
  {
    title: "AI Skills",
    description:
      "Explore AI tools and future technologies in fun ways.",
    icon: Sparkles,
    color: "bg-[#F0E8FF]",
  },
  {
    title: "Finance",
    description:
      "Learn smart money habits through fun activities.",
    icon: Landmark,
    color: "bg-[#E8F7EA]",
  },
];

export default function Programs() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
            Explore Programs
          </span>

          <h2 className="mt-6 font-heading text-4xl font-bold text-foreground md:text-5xl">
            Learning kids actually enjoy
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Fun, engaging, and curiosity-driven learning
            experiences designed to help children grow with
            confidence.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
                duration: 0.4,
              }}
              viewport={{ once: true }}
              className="group rounded-[32px] border border-border bg-card p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
            >
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-3xl ${program.color}`}
              >
                <program.icon className="h-8 w-8 text-primary" />
              </div>

              <h3 className="text-2xl font-bold text-foreground">
                {program.title}
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {program.description}
              </p>

              <button className="mt-6 font-semibold text-primary transition group-hover:translate-x-1">
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
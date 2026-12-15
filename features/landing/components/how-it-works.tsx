"use client";

import { motion } from "motion/react";
import {
  CalendarCheck2,
  ClipboardCheck,
  GraduationCap,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    title: "Book a Free Trial",
    description:
      "Choose a program and schedule a free interactive trial class.",
    icon: CalendarCheck2,
    color: "bg-[#FFE4D6]",
  },
  {
    title: "Personalized Assessment",
    description:
      "We understand your child’s learning style, strengths, and interests.",
    icon: ClipboardCheck,
    color: "bg-[#FFF4D6]",
  },
  {
    title: "Interactive Learning",
    description:
      "Children join engaging 1:1 or small group classes (max 6 students).",
    icon: GraduationCap,
    color: "bg-[#E6F8F7]",
  },
  {
    title: "Track Progress",
    description:
      "Parents receive updates, reports, and growth insights regularly.",
    icon: BarChart3,
    color: "bg-[#F0E8FF]",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
            How Quantids Works
          </span>

          <h2 className="mt-6 font-heading text-4xl font-bold md:text-5xl">
            A simple journey to
            <span className="text-primary">
              {" "}better learning
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            From free trial to personalized learning —
            we make every step simple, engaging,
            and meaningful for kids and parents.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">

          {/* line */}
          <div className="absolute left-0 top-24 hidden h-[2px] w-full bg-border lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
                className="relative rounded-[32px] border border-border bg-card p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
              >
                {/* Step Number */}
                <div className="absolute right-6 top-6 text-5xl font-bold text-border">
                  0{index + 1}
                </div>

                {/* Icon */}
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-3xl ${step.color}`}
                >
                  <step.icon className="h-8 w-8 text-primary" />
                </div>

                <h3 className="text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
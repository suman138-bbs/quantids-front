"use client";

import { motion } from "motion/react";
import {
  Compass,
  Lightbulb,
  Users,
  Sparkles,
} from "lucide-react";

const features = [
  {
    title: "Experiential Lessons",
    description:
      "Kids learn through projects, activities, and engaging adventures instead of memorization.",
    icon: Compass,
    bg: "bg-[#FFE4D6]",
  },
  {
    title: "Curiosity-Driven Learning",
    description:
      "We encourage children to ask questions, explore ideas, and enjoy learning naturally.",
    icon: Lightbulb,
    bg: "bg-[#FFF4D6]",
  },
  {
    title: "Small Interactive Classes",
    description:
      "Maximum 6 students per class to ensure personalized attention and interaction.",
    icon: Users,
    bg: "bg-[#E6F8F7]",
  },
  {
    title: "Confidence First",
    description:
      "We help kids communicate, create, and grow confidence through meaningful learning.",
    icon: Sparkles,
    bg: "bg-[#F0E8FF]",
  },
];

export default function LearningApproach() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
              Our Learning Approach
            </span>

            <h2 className="mt-6 font-heading text-4xl font-bold leading-tight md:text-5xl">
              Learning that goes
              <span className="text-primary">
                {" "}beyond traditional classrooms
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              At Quantids, children don’t just memorize —
              they explore, create, ask questions, and build
              confidence through meaningful experiences.
            </p>

            {/* Stats */}
            <div className="mt-10 flex gap-10">
              <div>
                <h3 className="text-4xl font-bold text-primary">
                  1:1
                </h3>
                <p className="text-muted-foreground">
                  Personalized Sessions
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-primary">
                  Max 6
                </h3>
                <p className="text-muted-foreground">
                  Students Per Class
                </p>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
                className="rounded-[32px] border border-border bg-card p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-3xl ${feature.bg}`}
                >
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
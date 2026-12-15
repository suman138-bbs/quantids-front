"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  ShieldCheck,
  GraduationCap,
  Users,
} from "lucide-react";

const trustPoints = [
  {
    title: "Personalized Learning",
    description:
      "Every child learns differently through personalized 1:1 and small-group learning.",
    icon: Users,
  },
  {
    title: "Progress Reports",
    description:
      "Parents receive clear updates on learning progress, strengths, and growth areas.",
    icon: BarChart3,
  },
  {
    title: "Expert Mentors",
    description:
      "Passionate educators who make learning engaging, interactive, and confidence-building.",
    icon: GraduationCap,
  },
  {
    title: "Safe Learning Space",
    description:
      "Small class sizes ensure attention, participation, and a positive environment.",
    icon: ShieldCheck,
  },
];

export default function ParentTrust() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Top Section */}
        <div className="text-center">
          <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
            Why Parents Choose Quantids
          </span>

          <h2 className="mt-6 font-heading text-4xl font-bold md:text-5xl">
            Designed for curious kids,
            <span className="text-primary">
              {" "}trusted by parents
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Personalized attention, small interactive
            classes, and meaningful learning experiences
            designed to help children grow confidently.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="rounded-[32px] border border-border bg-card p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FFE4D6]">
                <item.icon className="h-7 w-7 text-primary" />
              </div>

              <h3 className="text-xl font-bold text-foreground">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Highlight Card */}
        <div className="mt-16 rounded-[40px] bg-primary p-10 text-white lg:p-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            
            <div>
              <h3 className="font-heading text-3xl font-bold md:text-4xl">
                Learning that feels personal,
                engaging, and meaningful.
              </h3>

              <p className="mt-5 max-w-xl text-white/80">
                From 1:1 learning to small interactive
                classes, we help kids build confidence,
                curiosity, and real-world skills.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur-md">
                <h4 className="text-3xl font-bold">
                  1:1
                </h4>
                <p className="mt-2 text-white/80">
                  Personalized Learning
                </p>
              </div>

              <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur-md">
                <h4 className="text-3xl font-bold">
                  Max 6
                </h4>
                <p className="mt-2 text-white/80">
                  Students Per Class
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
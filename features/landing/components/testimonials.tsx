"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aarav's Parent",
    role: "Coding Program",
    feedback:
      "Quantids made learning exciting for my child. The small interactive classes really helped build confidence.",
  },
  {
    name: "Sofia's Parent",
    role: "English Program",
    feedback:
      "My daughter has become much more confident speaking English. She actually enjoys learning now.",
  },
  {
    name: "Ishan's Parent",
    role: "Math Program",
    feedback:
      "The personalized attention and engaging lessons helped my son improve while having fun.",
  },
];

export default function Testimonials() {
  return (
    <section className="px-5 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-accent px-5 py-2 text-sm font-semibold">
            Parent Stories
          </span>

          <h2 className="mt-6 font-heading text-4xl font-bold md:text-5xl">
            Loved by kids,
            <span className="text-primary">
              {" "}trusted by parents
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Helping children grow with confidence,
            curiosity, and meaningful learning experiences.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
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
              className="rounded-[32px] border border-border bg-card p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
            >
              {/* Stars */}
              <div className="mb-5 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-[#FFD166] text-[#FFD166]"
                  />
                ))}
              </div>

              {/* Feedback */}
              <p className="leading-8 text-muted-foreground">
                “{testimonial.feedback}”
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE4D6] text-lg font-bold text-primary">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    {testimonial.name}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
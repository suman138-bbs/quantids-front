"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface SignupLayoutProps {
  children: ReactNode;
}

const testimonials = {
  "/signup/grade": {
    quote:
      "My daughter became more confident after joining Quantids.",
    name:
      "Parent of Aarav",
  },

  "/signup/program": {
    quote:
      "Learning finally feels exciting for my child.",
    name:
      "Parent of Sofia",
  },

  "/signup/phone": {
    quote:
      "The small classes made a huge difference.",
    name:
      "Parent of Ishan",
  },

  "/signup/email": {
    quote:
      "Teachers genuinely care about every child.",
    name:
      "Parent of Emma",
  },
};

export default function SignupLayout({
  children,
}: SignupLayoutProps) {
  const pathname =
    usePathname();

  const testimonial =
    testimonials[
      pathname as keyof typeof testimonials
    ] ??
    testimonials[
      "/signup/grade"
    ];

  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* LEFT */}
      <div className="hidden bg-background lg:flex">
        <div className="p-14">
          <h1 className="text-3xl font-bold text-primary">
            Quantids
          </h1>

          <h2 className="mt-16 text-6xl font-bold leading-tight">
            A few quick steps
            to your child’s
            <span className="text-primary">
              {" "}
              first class.
            </span>
          </h2>

          <p className="mt-8 text-xl text-muted-foreground">
            Pick a grade,
            choose a program,
            and book a free class
            in minutes.
          </p>

          <div className="mt-20 rounded-[32px] border bg-card p-8">
            <p className="italic text-muted-foreground">
              “
              {
                testimonial.quote
              }
              ”
            </p>

            <p className="mt-5 font-semibold">
              {
                testimonial.name
              }
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-xl">
          {children}
        </div>
      </div>
    </div>
  );
}
"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Brain, Calculator, Code2, Landmark, Sparkles } from "lucide-react";

import { useOnboardingStore } from "@/store/onboarding-store";

const programs = [
  {
    title: "English",
    description:
      "Build communication confidence.",
    icon: Brain,
    color: "bg-[#FFE4D6]",
    emoji: "📚",
  },
  {
    title: "Math",
    description:
      "Fun logic & problem solving.",
    icon: Calculator,
    color: "bg-[#FFF4D6]",
    emoji: "➗",
  },
  {
    title: "Coding",
    description:
      "Build games and creative apps.",
    icon: Code2,
    color: "bg-[#E6F8F7]",
    emoji: "💻",
  },
  {
    title: "AI Skills",
    description:
      "Learn tomorrow’s technology.",
    icon: Sparkles,
    color: "bg-[#F0E8FF]",
    emoji: "🤖",
  },
  {
    title: "Finance",
    description:
      "Smart money habits for kids.",
    icon: Landmark,
    color: "bg-[#E8F7EA]",
    emoji: "💰",
  },
];

export default function ProgramPage() {
  const router = useRouter();

  const setProgram =
    useOnboardingStore(
      (state) =>
        state.setProgram
    );

  const handleSelect =
    (program: string) => {
      setProgram(program);

      router.push(
        "/signup/phone"
      );
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 2 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[28%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        Which program
        <span className="text-primary">
          {" "}would your child love?
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        Pick one to begin —
        you can always add more later.
      </p>

      {/* Cards */}
      <div className="mt-12 space-y-4">
        {programs.map(
          (
            program,
            index
          ) => (
            <motion.button
              key={
                program.title
              }
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay:
                  index * 0.05,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={() =>
                handleSelect(
                  program.title
                )
              }
              className={`group flex w-full items-center gap-5 rounded-[32px] border border-border p-6 text-left transition hover:border-primary hover:shadow-lg ${program.color}`}
            >
              {/* Emoji */}
              <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-white text-4xl shadow-sm">
                {
                  program.emoji
                }
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold">
                  {
                    program.title
                  }
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {
                    program.description
                  }
                </p>
              </div>

              {/* Circle */}
              <div className="h-7 w-7 rounded-full border-2 border-primary/40 transition group-hover:border-primary" />
            </motion.button>
          )
        )}
      </div>
    </div>
  );
}
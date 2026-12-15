"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useOnboardingStore } from "@/store/onboarding-store";

const grades = [
  "Pre School",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
];

export default function GradePage() {
  const router = useRouter();

  const setGrade =
    useOnboardingStore(
      (state) =>
        state.setGrade
    );

  const handleSelect =
    (grade: string) => {
      setGrade(grade);

      router.push(
        "/signup/program"
      );
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 1 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[14%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        What’s your child’s
        <span className="text-primary">
          {" "}grade?
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        We’ll match the
        right teacher and
        curriculum.
      </p>

      {/* Grid */}
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {grades.map(
          (grade, index) => (
            <motion.button
              key={grade}
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay:
                  index * 0.04,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() =>
                handleSelect(
                  grade
                )
              }
              className="rounded-[28px] border border-border bg-card p-6 text-center transition hover:border-primary hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">
                🎓
              </div>

              <p className="font-semibold">
                {grade}
              </p>
            </motion.button>
          )
        )}
      </div>
    </div>
  );
}
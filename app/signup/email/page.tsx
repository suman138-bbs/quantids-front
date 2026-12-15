"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useOnboardingStore } from "@/store/onboarding-store";

export default function EmailPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const setEmailStore =
    useOnboardingStore(
      (state) =>
        state.setEmail
    );

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidEmail =
    emailRegex.test(email);

  const handleContinue =
    async () => {
      try {
        setLoading(true);

        setEmailStore(
          email
        );

        router.push(
          "/signup/schedule"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 4 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[56%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        What’s your
        <span className="text-primary">
          {" "}
          email address?
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        We’ll send class
        updates and reminders.
      </p>

      {/* Email Input */}
      <div className="mt-10">
        <Input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          placeholder="you@example.com"
          className="h-16 rounded-[28px] text-lg"
        />
      </div>

      {/* Continue */}
      {isValidEmail && (
        <Button
          onClick={
            handleContinue
          }
          disabled={loading}
          className="mt-8 h-14 rounded-[24px] px-8 text-base"
        >
          {loading
            ? "Continuing..."
            : "Continue"}
        </Button>
      )}
    </div>
  );
}
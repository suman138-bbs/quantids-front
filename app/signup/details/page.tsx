"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useOnboardingStore } from "@/store/onboarding-store";

export default function DetailsPage() {
  const router = useRouter();

  const [
    parentName,
    setParentName,
  ] = useState("");

  const [
    childName,
    setChildName,
  ] = useState("");

  const [loading, setLoading] =
    useState(false);

  const {
    grade,
    program,
    phone,
    email,
    trialDate,
    trialTime,
    setParentName:
      setParentNameStore,
    setChildName:
      setChildNameStore,
    reset,
  } =
    useOnboardingStore();

  const canContinue =
    parentName.trim() &&
    childName.trim();

  const handleSubmit =
    async () => {
      try {
        setLoading(true);

        // Save to Zustand
        setParentNameStore(
          parentName
        );

        setChildNameStore(
          childName
        );

        // Payload
        const onboardingData =
          {
            parentName,
            childName,
            grade,
            program,
            phone,
            email,
            trialDate,
            trialTime,
          };

          console.log("Hello",onboardingData)

        await fetch(
  "/api/trial",
  {
    method: "POST",

    headers: {
      "Content-Type":
        "application/json",
    },

    body: JSON.stringify(
      onboardingData
    ),
  }
);

        // TODO:
        // Save to Firebase/Postgres later

        reset();

        router.push(
          "/signup/success"
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }

      
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 6 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[84%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        A few final
        <span className="text-primary">
          {" "}
          details
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        Help us personalize
        your child’s trial
        experience.
      </p>

      {/* Form */}
      <div className="mt-10 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Parent Name
          </label>

          <Input
            value={parentName}
            onChange={(e) =>
              setParentName(
                e.target.value
              )
            }
            placeholder="Enter parent name"
            className="h-16 rounded-[24px]"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Child Name
          </label>

          <Input
            value={childName}
            onChange={(e) =>
              setChildName(
                e.target.value
              )
            }
            placeholder="Enter child name"
            className="h-16 rounded-[24px]"
          />
        </div>
      </div>

      {/* CTA */}
      <Button
        disabled={
          !canContinue ||
          loading
        }
        onClick={
          handleSubmit
        }
        className="mt-8 h-16 w-full rounded-[28px] text-base font-semibold"
      >
        {loading
          ? "Booking..."
          : "Book Free Trial"}
      </Button>
    </div>
  );
}
"use client";

import { useRouter } from "next/navigation";

import {
  format,
  addDays,
} from "date-fns";

import { useState } from "react";

import { useOnboardingStore } from "@/store/onboarding-store";

const dates = Array.from(
  { length: 7 },
  (_, i) =>
    addDays(
      new Date(),
      i
    )
);

const timeSlots = [
  "7:00 AM",
  "8:00 AM",
  "9:00 AM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

export default function SchedulePage() {
  const router = useRouter();

  const [
    selectedDate,
    setSelectedDate,
  ] = useState("");

  const [
    selectedTime,
    setSelectedTime,
  ] = useState("");

  const setTrialDate =
    useOnboardingStore(
      (state) =>
        state.setTrialDate
    );

  const setTrialTime =
    useOnboardingStore(
      (state) =>
        state.setTrialTime
    );

  const handleTimeSelect =
    (
      time: string
    ) => {
      if (!selectedDate)
        return;

      setSelectedTime(
        time
      );

      setTrialDate(
        selectedDate
      );

      setTrialTime(
        time
      );

      router.push(
        "/signup/details"
      );
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 5 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[70%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        Pick a
        <span className="text-primary">
          {" "}
          free trial slot
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        Choose a convenient
        day and time.
      </p>

      {/* Dates */}
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {dates.map(
          (date) => {
            const value =
              format(
                date,
                "yyyy-MM-dd"
              );

            const active =
              selectedDate ===
              value;

            return (
              <button
                key={value}
                onClick={() =>
                  setSelectedDate(
                    value
                  )
                }
                className={`rounded-[28px] border p-5 transition ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-border hover:border-primary"
                }`}
              >
                <p className="text-sm">
                  {format(
                    date,
                    "EEE"
                  )}
                </p>

                <p className="mt-2 text-xl font-bold">
                  {format(
                    date,
                    "d"
                  )}
                </p>

                <p className="text-sm">
                  {format(
                    date,
                    "MMM"
                  )}
                </p>
              </button>
            );
          }
        )}
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div className="mt-10">
          <h3 className="mb-5 font-semibold">
            Select Time
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {timeSlots.map(
              (time) => (
                <button
                  key={time}
                  onClick={() =>
                    handleTimeSelect(
                      time
                    )
                  }
                  className="rounded-[24px] border border-border p-5 transition hover:border-primary hover:bg-primary hover:text-white"
                >
                  {time}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
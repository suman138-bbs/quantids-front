"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

import { Input } from "@/components/ui/input";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useOnboardingStore } from "@/store/onboarding-store";

declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier;
  }
}

export default function PhonePage() {
  const router = useRouter();

  const [phone, setPhone] =
    useState("");

  const [otp, setOtp] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [otpSent, setOtpSent] =
    useState(false);

  const setPhoneStore =
    useOnboardingStore(
      (state) =>
        state.setPhone
    );

  const setConfirmationResult =
    useOnboardingStore(
      (state) =>
        state
          .setConfirmationResult
    );

  const confirmationResult =
    useOnboardingStore(
      (state) =>
        state
          .confirmationResult
    );

  // SEND OTP
  const sendOTP =
    async (
      phoneNumber: string
    ) => {
      try {
        setLoading(true);

        if (
          !window
            .recaptchaVerifier
        ) {
          window.recaptchaVerifier =
            new RecaptchaVerifier(
              auth,
              "recaptcha-container",
              {
                size:
                  "invisible",
              }
            );
        }

        const confirmation =
          await signInWithPhoneNumber(
            auth,
            `+977${phoneNumber}`,
            window
              .recaptchaVerifier
          );

        setPhoneStore(
          phoneNumber
        );

        setConfirmationResult(
          confirmation
        );

        setOtpSent(true);
      } catch (error) {
        console.error(error);

        alert(
          "Failed to send OTP"
        );
      } finally {
        setLoading(false);
      }
    };

  // VERIFY OTP
  const verifyOTP =
    async (
      code: string
    ) => {
      try {
        setLoading(true);

        await confirmationResult.confirm(
          code
        );

        router.push(
          "/signup/email"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Invalid OTP"
        );
      } finally {
        setLoading(false);
      }
    };

  // PHONE INPUT
  const handlePhoneChange =
    (
      value: string
    ) => {
      const onlyNumbers =
        value.replace(
          /\D/g,
          ""
        );

      setPhone(
        onlyNumbers
      );

      // Auto send OTP
      if (
        onlyNumbers.length ===
        10
      ) {
        setTimeout(() => {
          sendOTP(
            onlyNumbers
          );
        }, 500);
      }
    };

  // OTP INPUT
  const handleOTPChange =
    (
      value: string
    ) => {
      setOtp(value);

      // Auto verify OTP
      if (
        value.length === 6
      ) {
        verifyOTP(value);
      }
    };

  return (
    <div>
      {/* Progress */}
      <p className="mb-5 text-sm font-semibold text-muted-foreground">
        STEP 3 OF 7
      </p>

      <div className="mb-10 h-2 rounded-full bg-muted">
        <div className="h-2 w-[42%] rounded-full bg-primary" />
      </div>

      {/* Heading */}
      <h1 className="font-heading text-5xl font-bold leading-tight">
        What’s your
        <span className="text-primary">
          {" "}
          phone number?
        </span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground">
        We’ll send a
        verification code.
      </p>

      {/* Phone Input */}
      <div className="mt-10">
        <div className="flex overflow-hidden rounded-[28px] border border-border">
          <div className="flex items-center bg-muted px-5 font-semibold">
            +977
          </div>

          <Input
            value={phone}
            onChange={(e) =>
              handlePhoneChange(
                e.target.value
              )
            }
            placeholder="98XXXXXXXX"
            className="h-16 border-0 text-lg shadow-none focus-visible:ring-0"
          />
        </div>

        {loading &&
          !otpSent && (
            <p className="mt-4 text-sm text-muted-foreground">
              Sending OTP...
            </p>
          )}
      </div>

      {/* OTP Section */}
      {otpSent && (
        <div className="mt-10">
          <p className="mb-4 font-medium">
            Enter OTP
          </p>

          <InputOTP
            maxLength={6}
            value={otp}
            onChange={
              handleOTPChange
            }
          >
            <InputOTPGroup className="gap-4">
              <InputOTPSlot
                index={0}
              />
              <InputOTPSlot
                index={1}
              />
              <InputOTPSlot
                index={2}
              />
              <InputOTPSlot
                index={3}
              />
              <InputOTPSlot
                index={4}
              />
              <InputOTPSlot
                index={5}
              />
            </InputOTPGroup>
          </InputOTP>

          <p className="mt-4 text-sm text-muted-foreground">
            OTP sent to +977{" "}
            {phone}
          </p>

          {loading && (
            <p className="mt-3 text-sm text-muted-foreground">
              Verifying OTP...
            </p>
          )}
        </div>
      )}

      {/* Firebase Recaptcha */}
      <div id="recaptcha-container" />
    </div>
  );
}
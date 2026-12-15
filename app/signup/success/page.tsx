"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <CheckCircle2 className="h-20 w-20 text-primary" />

      <h1 className="mt-8 font-heading text-5xl font-bold">
        Trial booked 🎉
      </h1>

      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        We’ve received your
        request. Our team
        will contact you soon.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-[24px] bg-primary px-8 py-4 text-white"
      >
        Back to Home
      </Link>
    </div>
  );
}
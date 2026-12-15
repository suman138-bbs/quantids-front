"use client";

import { useState } from "react";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router =
    useRouter();

  const [
    email,
    setEmail,
  ] = useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const [
    loading,
    setLoading,
  ] = useState(false);

  const handleLogin =
    async () => {
      try {
        setLoading(true);

        const userCredential =
          await signInWithEmailAndPassword(
            auth,
            email,
            password
          );

        const firebaseUser =
          userCredential.user;

        const response =
          await fetch(
            `/api/auth/me?uid=${firebaseUser.uid}`
          );

        const user =
          await response.json();

        switch (
          user.role
        ) {
          case "SUPER_ADMIN":
          case "ADMIN":
            router.push(
              "/admin/dashboard"
            );
            break;

          case "OPERATIONS":
            router.push(
              "/operations/dashboard"
            );
            break;

          case "TEACHER":
            router.push(
              "/teacher/dashboard"
            );
            break;

          default:
            router.push(
              "/"
            );
        }
      } catch (error) {
        console.error(error);

        alert(
          "Invalid credentials"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div>
      <h1 className="text-4xl font-bold">
        Welcome back
      </h1>

      <p className="mt-2 text-muted-foreground">
        Login to continue.
      </p>

      <div className="mt-8 space-y-4">
        <Input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <Button
          onClick={
            handleLogin
          }
          className="w-full"
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </Button>
      </div>
    </div>
  );
}
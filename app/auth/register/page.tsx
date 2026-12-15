"use client";

import { useState } from "react";

import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth }
from "@/lib/firebase";

import { useRouter }
from "next/navigation";

import { Input }
from "@/components/ui/input";

import { Button }
from "@/components/ui/button";

export default function RegisterPage() {
  const router =
    useRouter();

  const [name, setName] =
    useState("");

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

  const register =
    async () => {
      try {
        setLoading(true);

        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          );

        const firebaseUser =
          userCredential.user;

        // Save user in DB
        await fetch(
          "/api/auth/register",
          {
            method:
              "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(
                {
                  firebaseUid:
                    firebaseUser.uid,

                  email,
                  name,
                }
              ),
          }
        );

        router.push(
          "/admin/trials"
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  return (
    <div>
      <h1 className="text-4xl font-bold">
        Create account
      </h1>

      <p className="mt-2 text-muted-foreground">
        Start managing
        Quantids.
      </p>

      <div className="mt-8 space-y-4">
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <Button
          onClick={register}
          className="w-full"
        >
          {loading
            ? "Creating..."
            : "Create account"}
        </Button>
      </div>
    </div>
  );
}
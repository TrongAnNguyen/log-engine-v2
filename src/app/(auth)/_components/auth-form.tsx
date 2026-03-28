"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";

import { authClient } from "@/server/better-auth/client";

type AuthMode = "login" | "signup";

function BrandMark() {
  return (
    <div className="border-border bg-surface text-primary flex h-12 w-12 items-center justify-center rounded-md border shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <span className="text-[11px] font-medium tracking-[0.32em]">LE</span>
    </div>
  );
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const isSignup = mode === "signup";

  return (
    <div className="border-border bg-surface/95 w-full max-w-sm rounded-md border p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
      <div className="flex flex-col items-center text-center">
        <BrandMark />
        <h1 className="text-primary mt-6 text-xl font-medium">
          {isSignup ? "Create your account" : "Sign in to LogEngine"}
        </h1>
        <p className="text-text mt-2 text-sm">
          {isSignup
            ? "Set up a workspace for your projects and logs."
            : "Resume your monitoring workspace."}
        </p>
      </div>

      <form
        className="mt-8 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setError(null);
          setIsSubmitting(true);

          void (async () => {
            try {
              if (isSignup) {
                await authClient.signUp.email({
                  name: formData.name,
                  email: formData.email,
                  password: formData.password,
                  callbackURL: "/dashboard",
                });
              } else {
                await authClient.signIn.email({
                  email: formData.email,
                  password: formData.password,
                  callbackURL: "/dashboard",
                });
              }

              router.push("/dashboard");
              router.refresh();
            } catch (cause) {
              setError(
                cause instanceof Error
                  ? cause.message
                  : "Unable to authenticate right now.",
              );
            } finally {
              setIsSubmitting(false);
            }
          })();
        }}
      >
        {isSignup ? (
          <label className="block">
            <span className="text-text mb-2 flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
              <User className="h-3.5 w-3.5" />
              Name
            </span>
            <input
              autoComplete="name"
              className="border-border bg-background text-primary placeholder:text-border focus:border-primary focus:ring-primary h-10 w-full rounded-md border px-3 text-sm transition outline-none focus:ring-1"
              name="name"
              onChange={(event) =>
                setFormData((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              placeholder="Alex Mercer"
              required
              value={formData.name}
            />
          </label>
        ) : null}

        <label className="block">
          <span className="text-text mb-2 flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
            <Mail className="h-3.5 w-3.5" />
            Email
          </span>
          <input
            autoComplete={isSignup ? "email" : "email"}
            className="border-border bg-background text-primary placeholder:text-border focus:border-primary focus:ring-primary h-10 w-full rounded-md border px-3 text-sm transition outline-none focus:ring-1"
            name="email"
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
            placeholder="you@company.com"
            required
            type="email"
            value={formData.email}
          />
        </label>

        <label className="block">
          <span className="text-text mb-2 flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
            <Lock className="h-3.5 w-3.5" />
            Password
          </span>
          <input
            autoComplete={isSignup ? "new-password" : "current-password"}
            className="border-border bg-background text-primary placeholder:text-border focus:border-primary focus:ring-primary h-10 w-full rounded-md border px-3 text-sm transition outline-none focus:ring-1"
            name="password"
            onChange={(event) =>
              setFormData((current) => ({
                ...current,
                password: event.target.value,
              }))
            }
            placeholder="••••••••"
            required
            type="password"
            value={formData.password}
          />
        </label>

        {error ? (
          <p className="border-error/40 bg-error/10 text-error rounded-md border px-3 py-2 text-sm">
            {error}
          </p>
        ) : null}

        <button
          className="bg-primary text-background flex h-10 w-full items-center justify-center rounded-md text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting
            ? "Working..."
            : isSignup
              ? "Create account"
              : "Sign in"}
        </button>
      </form>

      <p className="text-text mt-6 text-center text-sm">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <Link
          className="text-primary transition hover:opacity-80"
          href={isSignup ? "/login" : "/signup"}
        >
          {isSignup ? "Sign in" : "Create one"}
        </Link>
      </p>
    </div>
  );
}

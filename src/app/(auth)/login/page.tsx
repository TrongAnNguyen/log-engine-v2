"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { authClient } from "@/server/better-auth/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard",
    });

    setIsPending(false);

    if (signInError) {
      setError(signInError.message ?? "Unable to sign in.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <section className="w-full max-w-sm rounded-md border border-border bg-surface p-6 shadow-[inset_0_0_0_1px_#27272a]">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-6 w-6 items-center justify-center rounded-sm border border-border text-xs text-primary">
            L
          </div>
          <h1 className="text-base font-medium text-primary">LogEngine</h1>
          <p className="mt-1 text-sm text-zinc-500">Sign in to your account</p>
        </div>

        <form className="space-y-3" onSubmit={signIn}>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-zinc-200 outline-none transition placeholder:text-zinc-600 hover:border-zinc-600 focus:border-primary"
            required
          />
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-zinc-200 outline-none transition placeholder:text-zinc-600 hover:border-zinc-600 focus:border-primary"
            required
          />
          {error ? <p className="text-xs text-error">{error}</p> : null}
          <button
            type="submit"
            disabled={isPending}
            className="h-10 w-full rounded-md bg-primary text-sm font-medium text-black transition hover:opacity-90 disabled:opacity-65"
          >
            {isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-zinc-500">
          New to LogEngine?{" "}
          <Link href="/signup" className="text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}

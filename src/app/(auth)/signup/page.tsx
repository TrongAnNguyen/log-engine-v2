import Link from "next/link";

import { AuthForm } from "../_components/auth-form";

export default function SignupPage() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(237,237,237,0.08),_transparent_36%),radial-gradient(circle_at_bottom,_rgba(74,222,128,0.06),_transparent_32%)]" />
      <div className="w-full max-w-sm">
        <AuthForm mode="signup" />
        <p className="text-text mt-4 text-center text-xs">
          Start with a free workspace, then upgrade when you need more signal.
        </p>
      </div>
      <div className="sr-only">
        <Link href="/login">Login</Link>
      </div>
    </main>
  );
}

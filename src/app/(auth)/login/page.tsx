import Link from "next/link";

import { AuthForm } from "../_components/auth-form";

export default function LoginPage() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(237,237,237,0.08),_transparent_36%),radial-gradient(circle_at_bottom,_rgba(96,165,250,0.06),_transparent_32%)]" />
      <div className="w-full max-w-sm">
        <AuthForm mode="login" />
        <p className="text-text mt-4 text-center text-xs">
          By continuing, you agree to use LogEngine responsibly.
        </p>
      </div>
      <div className="sr-only">
        <Link href="/signup">Signup</Link>
      </div>
    </main>
  );
}

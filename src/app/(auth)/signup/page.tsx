import Link from "next/link";
import { Github } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-background)] text-[var(--color-text)] font-sans">
      <div className="w-full max-w-sm p-8 bg-[var(--color-surface)] rounded-md border border-[var(--color-border)] shadow-[inset_0_0_0_1px_#27272A]">
        <div className="flex flex-col items-center mb-8">
          <svg className="w-6 h-6 text-[var(--color-primary)] mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12h4l3-9 5 18 3-9h5" />
          </svg>
          <h1 className="text-xl font-medium text-[var(--color-primary)]">Log in to LogEngine</h1>
        </div>

        <form className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-[12px] text-[var(--color-text)]">Email address</label>
            <input 
              id="email" 
              type="email" 
              placeholder="you@example.com" 
              className="w-full h-[40px] px-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-sm text-[13px] text-[var(--color-primary)] placeholder-[#52525B] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-colors hover:border-[#52525B]" 
              required
            />
          </div>
          <button 
            type="submit" 
            className="w-full h-[40px] bg-[var(--color-primary)] text-[var(--color-background)] text-[13px] font-medium rounded-sm hover:opacity-90 transition-opacity"
          >
            Create account
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[var(--color-border)]"></div>
          </div>
          <div className="relative flex justify-center text-[12px]">
            <span className="bg-[var(--color-surface)] px-2 text-[#52525B]">or continue with</span>
          </div>
        </div>

        <button className="w-full h-[40px] flex items-center justify-center gap-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm text-[13px] font-medium text-[var(--color-primary)] hover:bg-[#18181B] transition-colors">
          <Github className="w-4 h-4" />
          GitHub
        </button>

        <p className="mt-6 text-center text-[12px] text-[var(--color-text)]">
          Already have an account?{" "}
          <Link href="/login" className="text-[var(--color-primary)] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

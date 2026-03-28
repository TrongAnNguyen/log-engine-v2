import Link from "next/link";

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
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path>
          </svg>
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

import { Search, User } from "lucide-react";

export function NavBar() {
  return (
    <header className="flex h-[56px] items-center justify-between px-6 border-b border-[var(--color-border)] bg-[var(--color-background)]">
      <div className="flex items-center gap-2 text-[14px]">
        <span className="text-[var(--color-text)] cursor-pointer hover:text-[var(--color-primary)] transition-colors">LogEngine</span>
        <span className="text-[#52525B]">/</span>
        <span className="text-[var(--color-primary)] font-medium">Select Project</span>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center w-[240px] h-[32px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm px-3 text-[13px] text-[#52525B]">
        <Search className="w-4 h-4 mr-2" />
        <span className="flex-1">Search...</span>
        <kbd className="hidden lg:inline-flex items-center gap-1 font-mono text-[10px] bg-[#18181B] px-1.5 py-0.5 rounded border border-[var(--color-border)]">
          <span className="text-xs">⌘</span>K
        </kbd>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center w-[24px] h-[24px] rounded-sm bg-[var(--color-surface)] border border-[var(--color-border)] hover:bg-[#18181B] transition-colors">
          <User className="w-3.5 h-3.5 text-[var(--color-text)]" />
        </button>
      </div>
    </header>
  );
}

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/server/better-auth";

type NavBarSession = {
  user: {
    name?: string | null;
    email: string;
    image?: string | null;
  };
};

function getInitials(name: string | null | undefined, email: string) {
  const source = name?.trim() || email;
  const parts = source.split(/\s+/).filter(Boolean);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
  return initials || email[0]?.toUpperCase() || "L";
}

export function NavBar({ session }: { session: NavBarSession }) {
  const initials = getInitials(session.user.name, session.user.email);

  return (
    <header className="border-border/80 bg-background/90 sticky top-0 z-20 h-14 border-b backdrop-blur">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="border-border bg-surface text-primary flex h-8 w-8 items-center justify-center rounded-md border text-[11px] font-medium tracking-[0.24em]">
            LE
          </div>
          <div className="text-text min-w-0 text-sm">
            <span className="text-primary">LogEngine</span>
            <span className="text-border mx-2">/</span>
            <span>Select Project</span>
          </div>
        </div>

        <div className="flex flex-1 justify-center">
          <label className="border-border bg-surface text-text flex h-9 w-full max-w-xs items-center gap-2 rounded-md border px-3 text-sm shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]">
            <span className="text-border">⌘K</span>
            <input
              aria-label="Search projects"
              className="text-primary placeholder:text-border w-full bg-transparent text-sm outline-none"
              placeholder="Search projects"
              readOnly
              type="search"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <form
            action={async () => {
              "use server";
              await auth.api.signOut({
                headers: await headers(),
              });
              redirect("/login");
            }}
          >
            <button
              type="submit"
              className="border-border bg-surface text-text hover:border-primary hover:text-primary flex items-center gap-3 rounded-md border px-3 py-1.5 text-sm transition"
            >
              <div className="border-border bg-background text-primary flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-medium">
                {initials}
              </div>
              <span className="hidden sm:block">
                {session.user.name ?? session.user.email}
              </span>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

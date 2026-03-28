import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/server/better-auth";

type NavBarProps = {
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
};

export function NavBar({ userName, userEmail, userImage }: NavBarProps) {
  const initials =
    userName
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") ?? "U";

  return (
    <header className="h-14 border-b border-border bg-background">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="text-sm text-text">
          <span className="text-primary">LogEngine</span>
          <span className="mx-2 text-border">/</span>
          <span>Select Project</span>
        </div>

        <div className="hidden w-full max-w-60 items-center rounded-md border border-border bg-surface px-3 py-2 text-xs text-zinc-500 sm:flex">
          <span className="mr-2">Search</span>
          <kbd className="ml-auto rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            ⌘K
          </kbd>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs text-primary">{userName ?? "User"}</p>
            <p className="text-[11px] text-zinc-500">{userEmail ?? ""}</p>
          </div>

          <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border border-border bg-zinc-900 text-[10px] text-zinc-300">
            {userImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={userImage}
                alt={userName ?? "User avatar"}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <form>
            <button
              type="submit"
              className="rounded-sm border border-border px-2.5 py-1 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-zinc-100"
              formAction={async () => {
                "use server";
                await auth.api.signOut({ headers: await headers() });
                redirect("/login");
              }}
            >
              Sign out
            </button>
          </form>

          <Link
            href="/dashboard"
            className="sr-only"
            aria-label="Back to dashboard"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </header>
  );
}

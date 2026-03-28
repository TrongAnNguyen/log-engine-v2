"use client";

import Link from "next/link";
import { authClient } from "@/server/better-auth/client";
import { useRouter } from "next/navigation";

export function NavBar() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <nav className="flex h-14 w-full items-center justify-between border-b border-border bg-background px-6">
      <div className="flex items-center gap-2">
        <Link href="/dashboard" className="text-[13px] font-medium text-primary hover:opacity-80 transition-opacity">
          LogEngine
        </Link>
        <span className="text-border text-[13px]">/</span>
        <span className="text-[13px] text-text">Dashboard</span>
      </div>

      <div className="flex items-center gap-4">
        {isPending ? (
          <div className="h-6 w-6 animate-pulse rounded-full bg-surface" />
        ) : session ? (
          <div className="flex items-center gap-4">
             <button 
              onClick={handleLogout}
              className="text-[12px] text-text hover:text-primary transition-colors"
            >
              Sign Out
            </button>
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-surface border border-border overflow-hidden">
               {session.user.image ? (
                <img src={session.user.image} alt={session.user.name} className="h-full w-full object-cover" />
               ) : (
                <span className="text-[10px] text-text font-medium">{session.user.name?.[0]?.toUpperCase()}</span>
               )}
            </div>
          </div>
        ) : (
          <Link 
            href="/login" 
            className="text-[13px] font-medium text-primary hover:underline"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

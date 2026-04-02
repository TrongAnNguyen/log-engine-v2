import { redirect } from "next/navigation";

import { NavBar } from "@/app/_components/nav-bar";
import { getSession } from "@/server/better-auth/server";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="bg-background text-text min-h-screen">
      <NavBar session={session} />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}

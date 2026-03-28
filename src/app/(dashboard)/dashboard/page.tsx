"use client";

import { useState } from "react";
import { api } from "@/trpc/react";
import { CreateProjectDialog } from "./_components/create-project-dialog";
import Link from "next/link";

export default function DashboardPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [projects] = api.project.list.useSuspenseQuery();

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-primary">Projects</h1>
          <p className="mt-2 text-[14px] text-text">Select a project to view its logs and health metrics.</p>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="h-10 rounded-sm bg-primary px-4 text-[13px] font-medium text-background transition-colors hover:opacity-90"
        >
          New Project
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {projects.length === 0 ? (
          <button
            onClick={() => setIsCreateOpen(true)}
            className="group flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border p-6 transition-all hover:border-primary hover:bg-surface/50"
          >
            <span className="text-[13px] text-text transition-colors group-hover:text-primary">No projects found</span>
            <span className="text-[12px] text-text/60">Click here to create your first one.</span>
          </button>
        ) : (
          projects.map((project: { id: string; name: string }) => (
            <Link
              key={project.id}
              href={`/dashboard/${project.id}`}
              className="group relative flex min-h-[160px] flex-col justify-between rounded-md border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-primary hover:bg-[#18181b]"
            >
              <div>
                <h3 className="text-[14px] font-medium text-primary">{project.name}</h3>
                <p className="mt-1 text-[12px] font-mono text-text/60">{project.id}</p>
              </div>

              {/* Monochromatic Sparkline Placeholder */}
              <div className="h-12 w-full border-t border-border pt-4">
                 <div className="h-full w-full rounded-sm bg-linear-to-r from-border/10 via-border/40 to-border/10 opacity-30 group-hover:opacity-50 transition-opacity" />
              </div>

              {/* Pulse Indicator */}
              <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-success opacity-20 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
            </Link>
          ))
        )}
      </div>

      {isCreateOpen && (
        <CreateProjectDialog onClose={() => setIsCreateOpen(false)} />
      )}
    </div>
  );
}

"use client";

import { CreateProjectDialog } from "@/app/(dashboard)/dashboard/_components/create-project-dialog";
import { api } from "@/trpc/react";
import type { RouterOutputs } from "@/trpc/react";

export default function DashboardPage() {
  const utils = api.useUtils();
  const { data: projects = [], isLoading } = api.project.list.useQuery();

  const deleteProject = api.project.delete.useMutation({
    onSuccess: async () => {
      await utils.project.list.invalidate();
    },
  });

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-primary">
            Projects
          </h1>
          <p className="text-sm text-zinc-500">
            Manage your personal project spaces.
          </p>
        </div>
        <CreateProjectDialog />
      </div>

      {isLoading ? (
        <div className="rounded-md border border-border bg-surface p-8 text-center">
          <p className="text-sm text-zinc-400">Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-md border border-dashed border-border bg-surface p-8 text-center">
          <p className="text-sm text-zinc-400">No projects found.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project: RouterOutputs["project"]["list"][number]) => (
            <article
              key={project.id}
              className="min-h-36 min-w-80 rounded-md border border-border bg-surface p-4 shadow-[inset_0_0_0_1px_#27272a] transition hover:-translate-y-px hover:bg-[#18181B]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-sm font-medium text-primary">
                    {project.name}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-zinc-500">
                    {project.id}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteProject.mutate({ projectId: project.id })}
                  className="rounded-sm border border-border px-2 py-1 text-[11px] text-zinc-400 transition hover:border-red-400 hover:text-red-300"
                  disabled={deleteProject.isPending}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

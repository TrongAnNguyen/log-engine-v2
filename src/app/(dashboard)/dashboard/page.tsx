import { FolderGit2 } from "lucide-react";

import { CreateProjectDialog } from "./_components/create-project-dialog";
import { DeleteProjectButton } from "./_components/delete-project-button";
import { getSession } from "@/server/better-auth/server";
import { api } from "@/trpc/server";

export default async function DashboardPage() {
  const [session, projects]: [
    Awaited<ReturnType<typeof getSession>>,
    Array<{
      id: string;
      name: string;
      createdAt: Date;
      updatedAt: Date;
    }>,
  ] = await Promise.all([getSession(), api.project.list()]);

  const tier = session?.user.tier ?? "FREE";

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <div className="border-border bg-surface text-text inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs tracking-[0.24em] uppercase">
            <span className="bg-success h-1.5 w-1.5 rounded-full" />
            {tier} workspace
          </div>
          <div className="space-y-1">
            <h1 className="text-primary text-2xl font-medium">
              Projects in your account
            </h1>
            <p className="text-text max-w-2xl text-sm">
              Each project keeps logs, API keys, and filters isolated so you can
              ship multiple apps without mixing signal.
            </p>
          </div>
        </div>

        <CreateProjectDialog />
      </div>

      {projects.length === 0 ? (
        <div className="border-border bg-surface/60 rounded-md border border-dashed p-10 text-center">
          <div className="border-border bg-background text-primary mx-auto flex h-12 w-12 items-center justify-center rounded-full border">
            <FolderGit2 className="h-5 w-5" />
          </div>
          <h2 className="text-primary mt-4 text-base font-medium">
            No projects found
          </h2>
          <p className="text-text mt-2 text-sm">
            Create your first project to start collecting logs.
          </p>
          <div className="mt-6 flex justify-center">
            <CreateProjectDialog />
          </div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              className="group border-border bg-surface hover:border-primary/40 rounded-md border p-5 transition hover:-translate-y-px hover:bg-[#18181b]"
              key={project.id}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-text text-xs tracking-[0.2em] uppercase">
                    Project Name
                  </p>
                  <h2 className="text-primary text-lg font-medium">
                    {project.name}
                  </h2>
                </div>

                <DeleteProjectButton
                  projectId={project.id}
                  projectName={project.name}
                />
              </div>

              <div className="border-border mt-6 space-y-1 border-t pt-4">
                <p className="text-text text-xs tracking-[0.2em] uppercase">
                  ID
                </p>
                <p className="text-primary font-mono text-sm">{project.id}</p>
              </div>

              <div className="text-text mt-5 flex items-center justify-between text-xs">
                <span>Created {project.createdAt.toLocaleDateString()}</span>
                <span className="text-border group-hover:text-text">
                  Ready for ingestion
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

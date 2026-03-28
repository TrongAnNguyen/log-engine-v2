"use client";

import { useState } from "react";

import { api } from "@/trpc/react";

export function CreateProjectDialog() {
  const utils = api.useUtils();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const createProject = api.project.create.useMutation({
    onSuccess: async () => {
      setName("");
      setError(null);
      setOpen(false);
      await utils.project.list.invalidate();
    },
    onError: (mutationError) => {
      setError(mutationError.message);
    },
  });

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-black transition hover:opacity-90"
      >
        New Project
      </button>

      {open ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-md border border-border bg-surface p-5">
            <h2 className="text-base font-medium text-primary">
              Create project
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Add a project to start ingesting logs.
            </p>

            <form
              className="mt-4 space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                setError(null);
                createProject.mutate({ name });
              }}
            >
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Project name"
                className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-zinc-200 outline-none transition focus:border-zinc-500"
              />

              {error ? (
                <p className="text-xs text-error">{error}</p>
              ) : null}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-sm border border-border px-3 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-zinc-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createProject.isPending}
                  className="rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-black transition disabled:opacity-60"
                >
                  {createProject.isPending ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

import { api } from "@/trpc/react";

export function CreateProjectDialog() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createProject = api.project.create.useMutation();

  return (
    <>
      <button
        className="border-primary bg-primary text-background inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-medium transition hover:opacity-90"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Plus className="h-4 w-4" />
        Create project
      </button>

      <dialog
        ref={dialogRef}
        className="border-border bg-surface text-text w-full max-w-md rounded-md border p-0 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop:bg-black/75"
      >
        <form
          className="space-y-6 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            setError(null);
            setIsSubmitting(true);

            void (async () => {
              try {
                await createProject.mutateAsync({ name });
                setName("");
                dialogRef.current?.close();
                router.refresh();
              } catch (cause) {
                setError(
                  cause instanceof Error
                    ? cause.message
                    : "Unable to create the project.",
                );
              } finally {
                setIsSubmitting(false);
              }
            })();
          }}
        >
          <div>
            <h2 className="text-primary text-base font-medium">New project</h2>
            <p className="text-text mt-1 text-sm">
              Create a workspace for a separate Next.js app, environment, or
              client.
            </p>
          </div>

          <label className="block">
            <span className="text-text mb-2 block text-xs tracking-[0.2em] uppercase">
              Project name
            </span>
            <input
              autoFocus
              className="border-border bg-background text-primary placeholder:text-border focus:border-primary focus:ring-primary h-10 w-full rounded-md border px-3 text-sm transition outline-none focus:ring-1"
              maxLength={80}
              onChange={(event) => setName(event.target.value)}
              placeholder="E-commerce production"
              required
              value={name}
            />
          </label>

          {error ? (
            <p className="border-error/40 bg-error/10 text-error rounded-md border px-3 py-2 text-sm">
              {error}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3">
            <button
              className="border-border text-text hover:border-primary hover:text-primary h-9 rounded-md border px-4 text-sm transition"
              type="button"
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
            <button
              className="bg-primary text-background h-9 rounded-md px-4 text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

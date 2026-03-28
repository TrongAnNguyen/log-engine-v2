"use client";

import { useState } from "react";
import { api } from "@/trpc/react";
import { useRouter } from "next/navigation";

export function CreateProjectDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const router = useRouter();
  const utils = api.useUtils();

  const createProject = api.project.create.useMutation({
    onSuccess: async () => {
      await utils.project.list.invalidate();
      setName("");
      onClose();
      router.refresh();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    createProject.mutate({ name });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-md border border-border bg-surface p-6 shadow-lg">
        <h2 className="mb-4 text-lg font-medium text-primary">Create New Project</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="name" className="text-[12px] text-text">
              Project Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. My Awesome App"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 w-full rounded-sm border border-border bg-background px-3 py-2 text-[13px] text-primary placeholder-[#52525b] outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
              autoFocus
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-sm text-[13px] text-text hover:bg-background transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createProject.isPending}
              className="h-9 px-4 rounded-sm bg-primary text-[13px] font-medium text-background transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {createProject.isPending ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

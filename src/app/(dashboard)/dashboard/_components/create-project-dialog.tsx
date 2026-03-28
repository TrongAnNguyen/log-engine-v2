"use client";

import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { api } from "@/trpc/react";

export function CreateProjectDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const router = useRouter();

  const createProject = api.project.create.useMutation({
    onSuccess: () => {
      setIsOpen(false);
      setName("");
      router.refresh();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      createProject.mutate({ name });
    }
  };

  return (
    <>
      <div 
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center justify-center min-h-[160px] rounded-md border border-dashed border-[#27272A] hover:bg-[#121212] transition-colors cursor-pointer p-6"
      >
        <div className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center bg-[var(--color-surface)] mb-4 group-hover:bg-[#18181B]">
          <Plus className="w-4 h-4 text-[var(--color-primary)]" />
        </div>
        <span className="text-[13px] font-medium text-[var(--color-text)]">Create Project</span>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md shadow-lg flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
              <h2 className="text-[14px] font-medium text-[var(--color-primary)]">New Project</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div className="space-y-2">
                <label className="text-[12px] text-[var(--color-text)]" htmlFor="projectName">
                  Project Name
                </label>
                <input
                  id="projectName"
                  autoFocus
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. E-commerce Production"
                  className="w-full h-[40px] px-3 bg-[var(--color-background)] border border-[var(--color-border)] rounded-sm text-[13px] text-[var(--color-primary)] placeholder-[#52525B] focus:outline-none focus:border-[var(--color-text)] transition-colors"
                  disabled={createProject.isPending}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 h-[32px] text-[13px] text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                  disabled={createProject.isPending}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!name.trim() || createProject.isPending}
                  className="flex items-center justify-center px-4 h-[32px] bg-[var(--color-primary)] text-[var(--color-background)] rounded-sm text-[13px] font-medium disabled:opacity-50 transition-opacity min-w-[80px]"
                >
                  {createProject.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

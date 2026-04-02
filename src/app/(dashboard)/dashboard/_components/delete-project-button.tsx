"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";

import { api } from "@/trpc/react";

export function DeleteProjectButton({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const deleteProject = api.project.delete.useMutation();

  return (
    <button
      className="border-border bg-background text-text hover:border-error hover:text-error inline-flex h-8 items-center gap-2 rounded-md border px-3 text-xs transition disabled:cursor-not-allowed disabled:opacity-50"
      disabled={isSubmitting}
      onClick={async () => {
        if (!confirm(`Delete ${projectName}?`)) return;

        setIsSubmitting(true);
        try {
          await deleteProject.mutateAsync({ projectId });
          router.refresh();
        } finally {
          setIsSubmitting(false);
        }
      }}
      type="button"
    >
      <Trash2 className="h-3.5 w-3.5" />
      {isSubmitting ? "Deleting" : "Delete"}
    </button>
  );
}

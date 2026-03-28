import { Plus } from "lucide-react";

export default async function DashboardPage() {
  // This will be replaced with real data fetching in Task 5
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* Placeholder for project cards grid */}
        <div className="flex flex-col items-center justify-center min-h-[160px] rounded-md border border-dashed border-[#27272A] hover:bg-[#121212] transition-colors cursor-pointer p-6">
          <div className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center bg-[var(--color-surface)] mb-4 group-hover:bg-[#18181B]">
            <Plus className="w-4 h-4 text-[var(--color-primary)]" />
          </div>
          <span className="text-[13px] font-medium text-[var(--color-text)]">Create Project</span>
        </div>
      </div>
    </div>
  );
}

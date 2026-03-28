import { Plus } from "lucide-react";
import { api, HydrateClient } from "@/trpc/server";
import { CreateProjectDialog } from "./_components/create-project-dialog";

export default async function DashboardPage() {
  const projects = await api.project.list();

  return (
    <HydrateClient>
      <div className="space-y-6">
        <h1 className="text-xl font-medium text-[var(--color-primary)] mb-6">Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <CreateProjectDialog />
          
          {projects.map((project: { id: string; name: string }) => (
            <div 
              key={project.id} 
              className="flex flex-col justify-between min-h-[160px] rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[#18181B] transition-colors cursor-pointer hover:-translate-y-[1px] shadow-sm p-4"
            >
              <div>
                <h3 className="text-[14px] font-medium text-[var(--color-primary)] mb-1">{project.name}</h3>
                <p className="font-mono text-[10px] text-[#52525B]">ID: {project.id}</p>
              </div>
              
              <div className="h-10 mt-4 flex items-end">
                {/* Activity sparkline placeholder as per design spec */}
                <svg className="w-full h-full text-[#27272A]" preserveAspectRatio="none" viewBox="0 0 100 20">
                  <path d="M0 20 L 10 15 L 20 18 L 30 10 L 40 12 L 50 5 L 60 8 L 70 2 L 80 6 L 90 4 L 100 0" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  <path d="M0 20 L 10 15 L 20 18 L 30 10 L 40 12 L 50 5 L 60 8 L 70 2 L 80 6 L 90 4 L 100 0 L 100 20 Z" fill="currentColor" opacity="0.1" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </HydrateClient>
  );
}

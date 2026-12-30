import { useMemo, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { MediaFrame } from "../components/MediaFrame";
import { PROJECTS } from "../data/projects";
import type { ProjectCategory, ProjectItem } from "../types/editverse";

interface ProjectsPageProps {
  completedProjectSteps: string[];
  onToggleProjectStep: (stepId: string) => void;
}

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Cinematic Editing",
  "Movie Edits",
  "Instagram Reels",
  "YouTube Videos",
  "Gaming Montages",
  "Music Videos",
];

export function ProjectsPage({
  completedProjectSteps,
  onToggleProjectStep,
}: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const stepSet = useMemo(() => new Set(completedProjectSteps), [completedProjectSteps]);

  const filtered = useMemo(() => {
    return PROJECTS.filter(
      (p) => selectedCategory === "All" || p.category === selectedCategory
    );
  }, [selectedCategory]);

  const activeProject: ProjectItem | null = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="border-b border-[#1A1E2C] pb-8">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
          Practical Projects
        </h1>
        <p className="mt-2 max-w-[64ch] text-[15px] text-[#94A3B8]">
          Apply your skills on real-world briefs across cinema, trailers, short-form social, long-form
          YouTube essays, gaming montages, and music videos.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium border whitespace-nowrap transition-colors ${
                active
                  ? "bg-[#1B1F30] border-[#8B5CF6]/60 text-white"
                  : "bg-[#0F1117] border-[#1E2333] text-[#8E96AD] hover:text-white hover:border-[#2C344D]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
        {filtered.map((project) => {
          const doneSteps = project.steps.filter((s) => stepSet.has(s.id)).length;
          const pct = Math.round((doneSteps / project.steps.length) * 100);
          return (
            <article
              key={project.id}
              className="card-surface card-surface-interactive flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#1A1E2C]">
                <MediaFrame
                  src={project.imageUrl}
                  alt={project.title}
                  fallbackLabel={project.category}
                  className="h-full w-full"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="font-medium text-[#A78BFA]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.level}</span>
                </div>

                <h2 className="mt-2.5 text-[19px] font-semibold text-white">{project.title}</h2>
                <p className="mt-1 text-xs text-[#7E879E]">
                  {project.aspectRatio} · Target {project.durationTarget}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9CA3AF]">
                  {project.description}
                </p>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[#8E96AD]">
                    <span>Brief checklist</span>
                    <span className="font-mono tabular-nums text-[#E2E8F0]">
                      {doneSteps}/{project.steps.length}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1C2132]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#161926] py-2.5 text-sm font-medium text-white border border-[#242A3E] hover:border-[#8B5CF6]/60 hover:bg-[#1B1F30] transition-colors"
                >
                  Open Project Brief
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Project Brief Drawer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} project brief`}
        >
          <button
            type="button"
            className="fixed inset-0 bg-black/72 backdrop-blur-sm"
            onClick={() => setActiveProjectId(null)}
            aria-label="Close project brief"
          />
          <div className="relative z-10 flex h-full w-full max-w-[560px] flex-col bg-[#0C0E14] border-l border-[#22273A] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1D2232] p-6">
              <div>
                <p className="text-xs text-[#A78BFA]">
                  {activeProject.category} · {activeProject.level}
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold text-white">{activeProject.title}</h2>
                <p className="mt-1 text-xs text-[#7E879E]">
                  {activeProject.aspectRatio} · {activeProject.durationTarget} ·{" "}
                  {activeProject.recommendedSoftware}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProjectId(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] hover:text-white"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-[15px] leading-relaxed text-[#A4ACC2]">
                {activeProject.description}
              </p>

              <div className="rounded-xl bg-[#11141E] border border-[#1E2333] p-5">
                <h3 className="text-sm font-semibold text-white">Target deliverables</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#A4ACC2]">
                  {activeProject.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">Editing workflow checklist</h3>
                  <span className="font-mono text-xs tabular-nums text-[#8E96AD]">
                    {activeProject.steps.filter((s) => stepSet.has(s.id)).length}/
                    {activeProject.steps.length} complete
                  </span>
                </div>

                <div className="divide-y divide-[#1A1F2E] rounded-xl border border-[#1E2333] bg-[#0F1117]">
                  {activeProject.steps.map((step, index) => {
                    const checked = stepSet.has(step.id);
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => onToggleProjectStep(step.id)}
                        className="flex w-full items-start gap-3.5 p-4 text-left hover:bg-[#141724] transition-colors"
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            checked
                              ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                              : "bg-[#141721] border-[#313952] text-transparent"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <div>
                          <p
                            className={`text-sm font-medium ${
                              checked ? "text-[#A78BFA]" : "text-white"
                            }`}
                          >
                            {index + 1}. {step.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#8E96AD]">
                            {step.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

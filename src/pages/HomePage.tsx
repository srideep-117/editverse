import { ArrowRight, ChevronRight } from "lucide-react";
import { MediaFrame } from "../components/MediaFrame";
import { MEDIA_ASSETS } from "../data/assets";
import { ALL_LESSONS, COURSES, FEATURED_COURSES } from "../data/courses";
import { SOFTWARE_LIST } from "../data/software";
import type { LearningLevel, PageId } from "../types/editverse";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCourse: (courseId: string) => void;
  onFilterAcademy: (level: "All" | LearningLevel) => void;
  onSelectSoftware: (softwareId: string) => void;
  completedLessonIds: string[];
}

const PILLARS = [
  {
    index: "01.",
    title: "Visual-first craft theory",
    description:
      "Inspect timelines, J/L cuts, easing curves, transitions, and color scopes interactively before touching complex menus.",
  },
  {
    index: "02.",
    title: "Structured university path",
    description:
      "Progress deliberately from Beginner workstation hygiene through Intermediate pacing and Advanced film finishing pipelines.",
  },
  {
    index: "03.",
    title: "Software-agnostic mastery",
    description:
      "Learn core editorial judgment that transfers seamlessly between DaVinci Resolve, Premiere Pro, CapCut Desktop, Filmora, Shotcut, and Kdenlive.",
  },
  {
    index: "04.",
    title: "On-demand AI mentorship",
    description:
      "Ask EDITVERSE AI about codec exports, node trees, shortcut equivalents, or pacing notes inside a dedicated tutor workspace.",
  },
];

export function HomePage({
  onNavigate,
  onOpenCourse,
  onFilterAcademy,
  onSelectSoftware,
  completedLessonIds,
}: HomePageProps) {
  const completedSet = new Set(completedLessonIds);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#181C2A] hero-glow">
        <div className="mx-auto max-w-[1220px] px-6 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-[13px] font-medium tracking-wide text-[#A78BFA]">
                EDITVERSE · PC Video Editing Academy
              </p>
              <h1 className="mt-4 text-[clamp(2.4rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
                Master the Art of Video Editing.
              </h1>
              <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-[#A4ACC2]">
                An online video editing university engineered for desktop creators. Build real
                editorial intuition across storytelling, motion keyframes, sound design, and color
                science—from your first cut to theatrical delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate("academy")}
                  className="accent-button inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold text-white whitespace-nowrap shrink-0"
                >
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterAcademy("All");
                    onNavigate("academy");
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#12151F] px-6 py-3 text-[14px] font-medium text-[#E2E8F0] border border-[#242A3E] hover:border-[#8B5CF6]/55 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Courses
                </button>
              </div>
            </div>

            {/* Hero Cinematic Photograph */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#23283B] shadow-[0_24px_80px_-24px_rgba(88,28,135,0.4)]">
                <MediaFrame
                  src={MEDIA_ASSETS.heroSuite}
                  alt="Modern dark PC video editing and color grading workstation with dual reference monitors"
                  className="h-full w-full"
                  imgClassName="aspect-[16/10] lg:aspect-auto lg:h-full"
                  fallbackLabel="EDITVERSE Color Grading Suite"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/80 via-[#08090D]/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E2E8F0]">
                  <span>Color Grading & Finishing Track</span>
                  <span className="font-mono tabular-nums text-[#CBD5E1]">Rec.709 · 24 fps</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Studio Index Row below Hero Split */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#1D2232] pt-8 sm:grid-cols-4">
            <div>
              <p className="font-[var(--font-display)] text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {COURSES.length}
              </p>
              <p className="mt-1 text-[13px] text-[#8E96AD]">Structured courses</p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {ALL_LESSONS.length}
              </p>
              <p className="mt-1 text-[13px] text-[#8E96AD]">Core video lessons</p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {SOFTWARE_LIST.length}
              </p>
              <p className="mt-1 text-[13px] text-[#8E96AD]">Supported PC editors</p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                4
              </p>
              <p className="mt-1 text-[13px] text-[#8E96AD]">Interactive visual labs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-[1220px] px-6 py-16 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[26px] font-semibold tracking-[-0.015em] text-white sm:text-[32px]">
              Featured Courses
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#94A3B8]">
              Start with core foundations, sharpen your editorial pacing, or dive into node-based
              color science.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onFilterAcademy("All");
              onNavigate("academy");
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] hover:text-white transition-colors whitespace-nowrap"
          >
            View all courses
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
          {FEATURED_COURSES.map((course) => {
            const doneCount = course.lessons.filter((l) => completedSet.has(l.id)).length;
            return (
              <article
                key={course.id}
                className="card-surface card-surface-interactive group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#1A1E2D]">
                  <MediaFrame
                    src={course.imageUrl}
                    alt={course.title}
                    fallbackLabel={course.title}
                    accentHue={course.accentHue}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[12px] text-[#94A3B8]">
                    <span className="font-medium text-[#A78BFA]">{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{course.lessons.length} lessons</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{course.duration}</span>
                  </div>
                  <h3 className="mt-2.5 text-[19px] font-semibold text-white">{course.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#9CA3AF]">
                    {course.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#1A1E2C] pt-4">
                    <span className="font-mono text-[12px] tabular-nums text-[#7E879E]">
                      {doneCount}/{course.lessons.length} completed
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenCourse(course.id)}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-white hover:text-[#A78BFA] transition-colors whitespace-nowrap"
                    >
                      Open syllabus
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Popular Editing Software */}
      <section className="border-y border-[#161926] bg-[#0B0D13]/70">
        <div className="mx-auto max-w-[1220px] px-6 py-16 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[26px] font-semibold tracking-[-0.015em] text-white sm:text-[32px]">
                Popular Editing Software
              </h2>
              <p className="mt-2 max-w-[60ch] text-[15px] text-[#94A3B8]">
                Every major desktop editor covered—compare pricing, PC hardware needs, and workflow
                strengths side by side.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("software")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A78BFA] hover:text-white transition-colors whitespace-nowrap"
            >
              Compare all software
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOFTWARE_LIST.map((sw) => (
              <button
                key={sw.id}
                type="button"
                onClick={() => {
                  onSelectSoftware(sw.id);
                  onNavigate("software");
                }}
                className="card-surface card-surface-interactive flex items-start gap-4 rounded-2xl p-5 text-left"
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-[var(--font-display)] text-sm font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${sw.accentColor}40, ${sw.accentColor}15)`,
                    border: `1px solid ${sw.accentColor}55`,
                  }}
                >
                  {sw.monogram}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[16px] font-semibold text-white">{sw.name}</h3>
                    <span className="text-[12px] text-[#94A3B8] whitespace-nowrap shrink-0">
                      {sw.pricing}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#8E96AD] line-clamp-2">
                    {sw.tagline}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn With EDITVERSE */}
      <section className="mx-auto max-w-[1220px] px-6 py-16 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[26px] font-semibold tracking-[-0.015em] text-white sm:text-[32px]">
            Why Learn with EDITVERSE
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#94A3B8]">
            Designed to replace fragmented tutorials with a calm, rigorous post-production
            curriculum built specifically for PC editing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#1D2232] pt-10 md:grid-cols-2">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-2">
              <h3 className="text-[19px] font-semibold text-white">
                <span className="mr-2 font-mono text-[15px] font-medium text-[#A78BFA]">
                  {pillar.index}
                </span>
                {pillar.title}
              </h3>
              <p className="max-w-[56ch] text-[15px] leading-relaxed text-[#94A3B8]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Focused Secondary Callout */}
        <div className="mt-14 rounded-2xl border border-[#252A3F] bg-gradient-to-br from-[#121420] via-[#0F1117] to-[#0C1220] p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h3 className="text-[22px] font-semibold text-white sm:text-[26px]">
              Learn by manipulating real post-production diagrams.
            </h3>
            <p className="mt-2 text-[15px] text-[#9CA3AF]">
              Scrub J-cuts and L-cuts, tune easing curves, preview scene transitions, and balance
              exposure inside the Visual Learning Lab.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("lab")}
              className="accent-button rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
            >
              Open Visual Lab
            </button>
            <button
              type="button"
              onClick={() => onNavigate("ai")}
              className="rounded-lg bg-[#161926] px-5 py-2.5 text-sm font-medium text-[#E2E8F0] border border-[#262C42] hover:border-[#8B5CF6]/55 transition-colors whitespace-nowrap"
            >
              Ask EDITVERSE AI
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

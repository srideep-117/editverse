import { useMemo, useState } from "react";
import { ArrowRight, Bookmark, Check, RotateCcw } from "lucide-react";
import { ALL_LESSONS, COURSES } from "../data/courses";
import { PROJECTS } from "../data/projects";
import { computeCurrentLevel } from "../lib/learningStore";
import type { LearningLevel, PageId } from "../types/editverse";

interface MyLearningPageProps {
  completedLessonIds: string[];
  savedLessonIds: string[];
  completedProjectSteps: string[];
  onToggleCompleteLesson: (lessonId: string) => void;
  onToggleSaveLesson: (lessonId: string) => void;
  onOpenCourse: (courseId: string) => void;
  onNavigate: (page: PageId) => void;
  onResetProgress: () => void;
}

export function MyLearningPage({
  completedLessonIds,
  savedLessonIds,
  completedProjectSteps,
  onToggleCompleteLesson,
  onToggleSaveLesson,
  onOpenCourse,
  onNavigate,
  onResetProgress,
}: MyLearningPageProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const savedSet = useMemo(() => new Set(savedLessonIds), [savedLessonIds]);
  const projectStepSet = useMemo(() => new Set(completedProjectSteps), [completedProjectSteps]);

  const stats = useMemo(() => computeCurrentLevel(completedLessonIds), [completedLessonIds]);

  const completedLessons = useMemo(
    () => ALL_LESSONS.filter((l) => completedSet.has(l.id)),
    [completedSet]
  );
  const savedLessons = useMemo(() => ALL_LESSONS.filter((l) => savedSet.has(l.id)), [savedSet]);

  const totalProjectSteps = useMemo(
    () => PROJECTS.reduce((acc, p) => acc + p.steps.length, 0),
    []
  );
  const completedProjectsCount = useMemo(
    () => PROJECTS.flatMap((p) => p.steps).filter((s) => projectStepSet.has(s.id)).length,
    [projectStepSet]
  );

  const levelBreakdown = useMemo(() => {
    const levels: LearningLevel[] = ["Beginner", "Intermediate", "Advanced"];
    return levels.map((lvl) => {
      const lessons = ALL_LESSONS.filter((l) => l.level === lvl);
      const done = lessons.filter((l) => completedSet.has(l.id)).length;
      const pct = lessons.length > 0 ? Math.round((done / lessons.length) * 100) : 0;
      return { level: lvl, done, total: lessons.length, pct };
    });
  }, [completedSet]);

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[#1A1E2C] pb-8">
        <div>
          <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
            My Learning
          </h1>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#94A3B8]">
            Track completed lessons, bookmarked sessions, project milestones, and your current
            academy level. Progress is saved locally in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {confirmingReset ? (
            <>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-lg bg-[#7F1D1D] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#991B1B]"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg bg-[#151824] px-3.5 py-2 text-xs font-medium text-[#CBD5E1] border border-[#252B40]"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#12151F] px-3.5 py-2 text-xs font-medium text-[#A4ACC2] border border-[#22273A] hover:border-[#8B5CF6]/55 hover:text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset progress
            </button>
          )}
        </div>
      </div>

      {/* Overview KPI Strip */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface rounded-2xl p-6">
          <p className="text-xs text-[#7E879E]">Current Learning Level</p>
          <p className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#A78BFA]">
            {stats.level}
          </p>
          <p className="mt-1.5 text-xs text-[#8E96AD]">{stats.nextMilestoneText}</p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <p className="text-xs text-[#7E879E]">Overall Progress</p>
          <p className="mt-2 font-[var(--font-display)] text-2xl font-bold tabular-nums text-white">
            {stats.percent}%
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#1C2132]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-all duration-300"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <p className="text-xs text-[#7E879E]">Completed Lessons</p>
          <p className="mt-2 font-[var(--font-display)] text-2xl font-bold tabular-nums text-white">
            {stats.completedCount}{" "}
            <span className="text-base font-normal text-[#6D768E]">/ {stats.totalCount}</span>
          </p>
          <p className="mt-1.5 text-xs text-[#8E96AD]">Across {COURSES.length} academy courses</p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <p className="text-xs text-[#7E879E]">Project Checklist Steps</p>
          <p className="mt-2 font-[var(--font-display)] text-2xl font-bold tabular-nums text-white">
            {completedProjectsCount}{" "}
            <span className="text-base font-normal text-[#6D768E]">/ {totalProjectSteps}</span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate("projects")}
            className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] hover:text-white"
          >
            Open Practical Projects
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Track Progress Breakdown */}
      <section className="mt-8 card-surface rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white">Progress by Learning Level</h2>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {levelBreakdown.map((item) => (
            <div key={item.level}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-white">{item.level}</span>
                <span className="font-mono text-xs tabular-nums text-[#94A3B8]">
                  {item.done}/{item.total} · {item.pct}%
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#1C2132]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-all duration-300"
                  style={{ width: `${item.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Saved & Completed Split */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 items-start">
        {/* Saved Lessons */}
        <section className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#1A1E2C] pb-4">
            <h2 className="text-lg font-semibold text-white">Saved Lessons</h2>
            <span className="font-mono text-xs tabular-nums text-[#8E96AD]">
              {savedLessons.length} saved
            </span>
          </div>

          {savedLessons.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#94A3B8]">No saved lessons yet.</p>
              <button
                type="button"
                onClick={() => onNavigate("academy")}
                className="mt-4 rounded-lg bg-[#161926] px-4 py-2 text-xs font-medium text-white border border-[#242A3E] hover:border-[#8B5CF6]/55"
              >
                Browse Academy
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1A1F2E]">
              {savedLessons.map((lesson) => (
                <li key={lesson.id} className="flex items-start justify-between gap-3 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#7E879E]">
                      {lesson.courseTitle} · {lesson.duration}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenCourse(lesson.courseId)}
                      className="mt-1 text-left text-sm font-medium text-white hover:text-[#A78BFA] transition-colors"
                    >
                      {lesson.title}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveLesson(lesson.id)}
                    aria-label={`Remove ${lesson.title} from saved`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1C1730] text-[#A78BFA] border border-[#8B5CF6]/40 hover:text-white"
                  >
                    <Bookmark className="h-3.5 w-3.5" fill="currentColor" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Completed Lessons */}
        <section className="card-surface rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#1A1E2C] pb-4">
            <h2 className="text-lg font-semibold text-white">Completed Lessons</h2>
            <span className="font-mono text-xs tabular-nums text-[#8E96AD]">
              {completedLessons.length} done
            </span>
          </div>

          {completedLessons.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#94A3B8]">Complete your first lesson to see it here.</p>
              <button
                type="button"
                onClick={() => onNavigate("academy")}
                className="mt-4 rounded-lg bg-[#161926] px-4 py-2 text-xs font-medium text-white border border-[#242A3E] hover:border-[#8B5CF6]/55"
              >
                Start Learning
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#1A1F2E]">
              {completedLessons.map((lesson) => (
                <li key={lesson.id} className="flex items-start gap-3 py-4">
                  <button
                    type="button"
                    onClick={() => onToggleCompleteLesson(lesson.id)}
                    aria-label={`Mark ${lesson.title} incomplete`}
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#7E879E]">
                      {lesson.courseTitle} · {lesson.level}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenCourse(lesson.courseId)}
                      className="mt-1 text-left text-sm font-medium text-white hover:text-[#A78BFA] transition-colors"
                    >
                      {lesson.title}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

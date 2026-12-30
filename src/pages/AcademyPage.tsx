import { useMemo, useState } from "react";
import { Bookmark, Check, Clock, Search, X } from "lucide-react";
import { MediaFrame } from "../components/MediaFrame";
import { COURSES } from "../data/courses";
import type { Course, LearningLevel } from "../types/editverse";

interface AcademyPageProps {
  selectedLevel: "All" | LearningLevel;
  onSelectLevel: (level: "All" | LearningLevel) => void;
  activeCourseId: string | null;
  onOpenCourse: (courseId: string | null) => void;
  completedLessonIds: string[];
  savedLessonIds: string[];
  onToggleCompleteLesson: (lessonId: string) => void;
  onToggleSaveLesson: (lessonId: string) => void;
}

const LEVELS: Array<"All" | LearningLevel> = ["All", "Beginner", "Intermediate", "Advanced"];

export function AcademyPage({
  selectedLevel,
  onSelectLevel,
  activeCourseId,
  onOpenCourse,
  completedLessonIds,
  savedLessonIds,
  onToggleCompleteLesson,
  onToggleSaveLesson,
}: AcademyPageProps) {
  const [query, setQuery] = useState("");
  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const savedSet = useMemo(() => new Set(savedLessonIds), [savedLessonIds]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      const levelMatch = selectedLevel === "All" || course.level === selectedLevel;
      const queryMatch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.softwareFocus.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q);
      return levelMatch && queryMatch;
    });
  }, [selectedLevel, query]);

  const activeCourse: Course | null = useMemo(
    () => COURSES.find((c) => c.id === activeCourseId) ?? null,
    [activeCourseId]
  );

  const levelGroups: LearningLevel[] =
    selectedLevel === "All" ? ["Beginner", "Intermediate", "Advanced"] : [selectedLevel];

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* Page Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1A1E2C] pb-8">
        <div>
          <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
            Learning Academy
          </h1>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#94A3B8]">
            Choose your track from Beginner foundations through Intermediate storytelling and
            Advanced color science. Track lessons and bookmark key sessions directly into My
            Learning.
          </p>
        </div>

        <div className="relative w-full md:w-[290px] shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D768E]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses or software..."
            aria-label="Search courses"
            className="w-full rounded-lg bg-[#0F1117] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#6D768E] border border-[#222738] focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
      </div>

      {/* Level Filter Segmented Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-[#0F1117] p-1 border border-[#1E2333]"
          role="tablist"
          aria-label="Filter courses by difficulty level"
        >
          {LEVELS.map((level) => {
            const active = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectLevel(level)}
                className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#1E2233] text-white shadow-sm"
                    : "text-[#8E96AD] hover:text-white"
                }`}
              >
                {level === "All" ? "All Levels" : level}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#8E96AD] tabular-nums">
          Showing {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
        </p>
      </div>

      {/* Grouped Course Tracks */}
      {filteredCourses.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#1F2433] bg-[#0F1117] p-12 text-center">
          <p className="text-base font-medium text-white">No courses match your search.</p>
          <p className="mt-1.5 text-sm text-[#8E96AD]">
            Try clearing your search term or switching to All Levels.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onSelectLevel("All");
            }}
            className="mt-5 rounded-lg bg-[#1A1E2D] px-4 py-2 text-sm font-medium text-white border border-[#2C334B] hover:border-[#8B5CF6]/50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {levelGroups.map((level) => {
            const groupCourses = filteredCourses.filter((c) => c.level === level);
            if (groupCourses.length === 0) return null;

            return (
              <section key={level}>
                <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#161A26] pb-3">
                  <h2 className="text-[22px] font-semibold text-white">{level} Track</h2>
                  <span className="text-xs text-[#7E879E] tabular-nums">
                    {groupCourses.length} {groupCourses.length === 1 ? "course" : "courses"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
                  {groupCourses.map((course) => {
                    const completedCount = course.lessons.filter((l) =>
                      completedSet.has(l.id)
                    ).length;
                    const pct = Math.round((completedCount / course.lessons.length) * 100);

                    return (
                      <article
                        key={course.id}
                        className="card-surface card-surface-interactive flex flex-col overflow-hidden rounded-2xl"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#1A1E2C]">
                          <MediaFrame
                            src={course.imageUrl}
                            alt={course.title}
                            fallbackLabel={course.category}
                            accentHue={course.accentHue}
                            className="h-full w-full"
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

                          <h3 className="mt-2.5 text-[18px] font-semibold text-white">
                            {course.title}
                          </h3>
                          <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#9CA3AF]">
                            {course.description}
                          </p>

                          <div className="mt-5">
                            <div className="flex items-center justify-between text-[12px] text-[#8E96AD]">
                              <span>{course.softwareFocus}</span>
                              <span className="font-mono tabular-nums text-[#E2E8F0]">
                                {completedCount}/{course.lessons.length} ({pct}%)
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
                            onClick={() => onOpenCourse(course.id)}
                            className="mt-5 w-full rounded-lg bg-[#161926] py-2.5 text-sm font-medium text-white border border-[#242A3E] hover:border-[#8B5CF6]/60 hover:bg-[#1B1F30] transition-colors"
                          >
                            {completedCount > 0 ? "Continue Course" : "View Syllabus"}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Course Syllabus Slide-Over Drawer */}
      {activeCourse && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCourse.title} syllabus`}
        >
          <button
            type="button"
            className="fixed inset-0 bg-black/72 backdrop-blur-sm"
            onClick={() => onOpenCourse(null)}
            aria-label="Close course syllabus"
          />
          <div className="relative z-10 flex h-full w-full max-w-[560px] flex-col bg-[#0C0E14] border-l border-[#22273A] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1D2232] p-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="font-medium text-[#A78BFA]">{activeCourse.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCourse.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeCourse.duration}</span>
                </div>
                <h2 className="mt-2 text-2xl font-semibold text-white">{activeCourse.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenCourse(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] hover:text-white hover:bg-[#1E2233]"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-[15px] leading-relaxed text-[#A4ACC2]">
                {activeCourse.description}
              </p>

              <div className="rounded-xl bg-[#11141E] border border-[#1E2333] p-5">
                <h3 className="text-sm font-semibold text-white">What you will master</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#A4ACC2]">
                  {activeCourse.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">
                    Curriculum ({activeCourse.lessons.length} lessons)
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#8E96AD]">
                    {activeCourse.lessons.filter((l) => completedSet.has(l.id)).length} completed
                  </span>
                </div>

                <div className="divide-y divide-[#1A1F2E] rounded-xl border border-[#1E2333] bg-[#0F1117]">
                  {activeCourse.lessons.map((lesson, idx) => {
                    const isDone = completedSet.has(lesson.id);
                    const isSaved = savedSet.has(lesson.id);
                    return (
                      <div key={lesson.id} className="flex items-start gap-3.5 p-4">
                        <button
                          type="button"
                          onClick={() => onToggleCompleteLesson(lesson.id)}
                          aria-label={
                            isDone
                              ? `Mark ${lesson.title} incomplete`
                              : `Mark ${lesson.title} complete`
                          }
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isDone
                              ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                              : "bg-[#141721] border-[#313952] text-transparent hover:border-[#8B5CF6]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </button>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[#7E879E]">
                            <span className="font-mono tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Clock className="h-3 w-3" />
                              {lesson.duration}
                            </span>
                          </div>
                          <p
                            className={`mt-1 text-sm font-medium ${
                              isDone ? "text-[#A78BFA]" : "text-white"
                            }`}
                          >
                            {lesson.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#8E96AD]">
                            {lesson.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleSaveLesson(lesson.id)}
                          aria-label={isSaved ? `Remove ${lesson.title} from saved` : `Save ${lesson.title}`}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isSaved
                              ? "bg-[#1C1730] border-[#8B5CF6]/60 text-[#A78BFA]"
                              : "bg-transparent border-transparent text-[#6D768E] hover:bg-[#171B28] hover:text-white"
                          }`}
                        >
                          <Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
                        </button>
                      </div>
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

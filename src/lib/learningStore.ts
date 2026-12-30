import { ALL_LESSONS } from "../data/courses";
import type { LearningLevel, LearningProgressState } from "../types/editverse";

const STORAGE_KEY = "editverse_learning_progress_v1";

const DEFAULT_PROGRESS: LearningProgressState = {
  completedLessonIds: ["fpe-1", "fpe-2", "drk-1"],
  savedLessonIds: ["srp-1", "ccg-1", "mks-2"],
  completedProjectSteps: ["pcs-1", "pir-1"],
  lastVisitedCourseId: "foundations-pc-editing",
};

export function loadLearningProgress(): LearningProgressState {
  if (typeof window === "undefined") {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS;
    }
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((x): x is string => typeof x === "string")
        : [],
      savedLessonIds: Array.isArray(parsed.savedLessonIds)
        ? parsed.savedLessonIds.filter((x): x is string => typeof x === "string")
        : [],
      completedProjectSteps: Array.isArray(parsed.completedProjectSteps)
        ? parsed.completedProjectSteps.filter((x): x is string => typeof x === "string")
        : [],
      lastVisitedCourseId:
        typeof parsed.lastVisitedCourseId === "string" ? parsed.lastVisitedCourseId : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveLearningProgress(state: LearningProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function computeCurrentLevel(completedLessonIds: string[]): {
  level: LearningLevel;
  completedCount: number;
  totalCount: number;
  percent: number;
  nextMilestoneText: string;
} {
  const validSet = new Set(completedLessonIds);
  const completedCount = ALL_LESSONS.filter((l) => validSet.has(l.id)).length;
  const totalCount = ALL_LESSONS.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  if (percent >= 65) {
    return {
      level: "Advanced",
      completedCount,
      totalCount,
      percent,
      nextMilestoneText:
        percent === 100
          ? "You have completed the full EDITVERSE core curriculum."
          : `${totalCount - completedCount} lessons remaining to finish the full academy track.`,
    };
  }
  if (percent >= 30) {
    const target = Math.ceil(totalCount * 0.65);
    return {
      level: "Intermediate",
      completedCount,
      totalCount,
      percent,
      nextMilestoneText: `${Math.max(0, target - completedCount)} more lessons to reach Advanced level.`,
    };
  }
  const target = Math.ceil(totalCount * 0.3);
  return {
    level: "Beginner",
    completedCount,
    totalCount,
    percent,
    nextMilestoneText: `${Math.max(0, target - completedCount)} more lessons to unlock Intermediate level.`,
  };
}

import { useEffect, useMemo, useState } from "react";
import { Sidebar } from "./components/Sidebar";
import {
  computeCurrentLevel,
  loadLearningProgress,
  saveLearningProgress,
} from "./lib/learningStore";
import { AcademyPage } from "./pages/AcademyPage";
import { AiTutorPage } from "./pages/AiTutorPage";
import { HomePage } from "./pages/HomePage";
import { MyLearningPage } from "./pages/MyLearningPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ShortcutLibraryPage } from "./pages/ShortcutLibraryPage";
import { SoftwareHubPage } from "./pages/SoftwareHubPage";
import { VisualLabPage } from "./pages/VisualLabPage";
import type { LearningLevel, LearningProgressState, PageId } from "./types/editverse";

const VALID_PAGES: PageId[] = [
  "home",
  "academy",
  "lab",
  "software",
  "shortcuts",
  "projects",
  "ai",
  "learning",
];

function getInitialPage(): PageId {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace(/^#\/?/, "") as PageId;
  return VALID_PAGES.includes(hash) ? hash : "home";
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [academyLevel, setAcademyLevel] = useState<"All" | LearningLevel>("All");
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [selectedSoftwareId, setSelectedSoftwareId] = useState<string | null>(null);

  const [progress, setProgress] = useState<LearningProgressState>(() => loadLearningProgress());

  useEffect(() => {
    saveLearningProgress(progress);
  }, [progress]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, "", `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCourse = (courseId: string) => {
    setActiveCourseId(courseId);
    setProgress((prev) => ({ ...prev, lastVisitedCourseId: courseId }));
    if (activePage !== "academy") {
      setAcademyLevel("All");
      navigate("academy");
    }
  };

  const handleToggleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleToggleSaveLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.savedLessonIds.includes(lessonId);
      return {
        ...prev,
        savedLessonIds: exists
          ? prev.savedLessonIds.filter((id) => id !== lessonId)
          : [...prev.savedLessonIds, lessonId],
      };
    });
  };

  const handleToggleProjectStep = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.completedProjectSteps.includes(stepId);
      return {
        ...prev,
        completedProjectSteps: exists
          ? prev.completedProjectSteps.filter((id) => id !== stepId)
          : [...prev.completedProjectSteps, stepId],
      };
    });
  };

  const handleResetProgress = () => {
    setProgress({
      completedLessonIds: [],
      savedLessonIds: [],
      completedProjectSteps: [],
      lastVisitedCourseId: null,
    });
  };

  const levelStats = useMemo(
    () => computeCurrentLevel(progress.completedLessonIds),
    [progress.completedLessonIds]
  );

  return (
    <div className="min-h-screen bg-[#08090D] text-[#F4F5F8]">
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={setMobileMenuOpen}
        progressPercent={levelStats.percent}
        currentLevel={levelStats.level}
      />

      <div className="flex min-h-screen flex-col lg:pl-[252px]">
        <main className="flex-1">
          {activePage === "home" && (
            <HomePage
              onNavigate={navigate}
              onOpenCourse={handleOpenCourse}
              onFilterAcademy={setAcademyLevel}
              onSelectSoftware={setSelectedSoftwareId}
              completedLessonIds={progress.completedLessonIds}
            />
          )}

          {activePage === "academy" && (
            <AcademyPage
              selectedLevel={academyLevel}
              onSelectLevel={setAcademyLevel}
              activeCourseId={activeCourseId}
              onOpenCourse={setActiveCourseId}
              completedLessonIds={progress.completedLessonIds}
              savedLessonIds={progress.savedLessonIds}
              onToggleCompleteLesson={handleToggleCompleteLesson}
              onToggleSaveLesson={handleToggleSaveLesson}
            />
          )}

          {activePage === "lab" && <VisualLabPage />}

          {activePage === "software" && (
            <SoftwareHubPage
              selectedSoftwareId={selectedSoftwareId}
              onSelectSoftware={setSelectedSoftwareId}
            />
          )}

          {activePage === "shortcuts" && <ShortcutLibraryPage />}

          {activePage === "projects" && (
            <ProjectsPage
              completedProjectSteps={progress.completedProjectSteps}
              onToggleProjectStep={handleToggleProjectStep}
            />
          )}

          {activePage === "ai" && <AiTutorPage />}

          {activePage === "learning" && (
            <MyLearningPage
              completedLessonIds={progress.completedLessonIds}
              savedLessonIds={progress.savedLessonIds}
              completedProjectSteps={progress.completedProjectSteps}
              onToggleCompleteLesson={handleToggleCompleteLesson}
              onToggleSaveLesson={handleToggleSaveLesson}
              onOpenCourse={handleOpenCourse}
              onNavigate={navigate}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>

        {/* Quiet minimal footer (hidden on full-height AI chat viewport) */}
        {activePage !== "ai" && (
          <footer className="border-t border-[#161926] bg-[#08090D]">
            <div className="mx-auto flex max-w-[1220px] flex-col gap-4 px-6 py-8 text-xs text-[#737C94] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
              <p>© {new Date().getFullYear()} EDITVERSE. Master the Art of Video Editing.</p>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => navigate("academy")}
                  className="hover:text-white transition-colors"
                >
                  Academy
                </button>
                <button
                  type="button"
                  onClick={() => navigate("lab")}
                  className="hover:text-white transition-colors"
                >
                  Visual Lab
                </button>
                <button
                  type="button"
                  onClick={() => navigate("software")}
                  className="hover:text-white transition-colors"
                >
                  Software Hub
                </button>
                <button
                  type="button"
                  onClick={() => navigate("shortcuts")}
                  className="hover:text-white transition-colors"
                >
                  Shortcuts
                </button>
                <button
                  type="button"
                  onClick={() => navigate("ai")}
                  className="hover:text-white transition-colors"
                >
                  EDITVERSE AI
                </button>
              </div>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}

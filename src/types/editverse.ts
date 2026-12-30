export type PageId =
  | "home"
  | "academy"
  | "lab"
  | "software"
  | "shortcuts"
  | "projects"
  | "ai"
  | "learning";

export type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
}

export interface Course {
  id: string;
  title: string;
  level: LearningLevel;
  category: string;
  description: string;
  duration: string;
  softwareFocus: string;
  imageUrl?: string;
  accentHue: "purple" | "blue" | "violet";
  lessons: Lesson[];
  outcomes: string[];
}

export interface SoftwareItem {
  id: string;
  name: string;
  developer: string;
  pricing: "Free" | "Freemium" | "Paid";
  priceNote: string;
  recommendedLevel: string;
  platforms: string;
  tagline: string;
  summary: string;
  bestFor: string[];
  strengths: string[];
  tradeoffs: string[];
  minSpecs: {
    ram: string;
    gpu: string;
    storage: string;
  };
  accentColor: string;
  monogram: string;
  officialUrl: string;
}

export type SoftwareName =
  | "DaVinci Resolve"
  | "Adobe Premiere Pro"
  | "CapCut Desktop"
  | "Filmora"
  | "Shotcut"
  | "Kdenlive";

export type ShortcutCategory =
  | "Playback"
  | "Timeline"
  | "Tools"
  | "Audio"
  | "Color"
  | "Export";

export interface ShortcutItem {
  id: string;
  action: string;
  software: SoftwareName;
  category: ShortcutCategory;
  windows: string;
  mac: string;
  description: string;
}

export type ProjectCategory =
  | "Cinematic Editing"
  | "Movie Edits"
  | "Instagram Reels"
  | "YouTube Videos"
  | "Gaming Montages"
  | "Music Videos";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  level: LearningLevel;
  aspectRatio: string;
  durationTarget: string;
  recommendedSoftware: string;
  description: string;
  imageUrl?: string;
  deliverables: string[];
  steps: {
    id: string;
    label: string;
    detail: string;
  }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  error?: boolean;
}

export interface LearningProgressState {
  completedLessonIds: string[];
  savedLessonIds: string[];
  completedProjectSteps: string[];
  lastVisitedCourseId: string | null;
}

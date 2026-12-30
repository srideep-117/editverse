import {
  BookOpen,
  Clapperboard,
  GraduationCap,
  Home,
  Keyboard,
  Layers,
  Menu,
  MessageSquare,
  Sliders,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PageId } from "../types/editverse";

interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
  section: "learn" | "tools" | "personal";
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home, section: "learn" },
  { id: "academy", label: "Learning Academy", icon: GraduationCap, section: "learn" },
  { id: "lab", label: "Visual Lab", icon: Sliders, section: "learn" },
  { id: "projects", label: "Practical Projects", icon: Clapperboard, section: "learn" },
  { id: "software", label: "Software Hub", icon: Layers, section: "tools" },
  { id: "shortcuts", label: "Shortcut Library", icon: Keyboard, section: "tools" },
  { id: "ai", label: "EDITVERSE AI", icon: MessageSquare, section: "tools" },
  { id: "learning", label: "My Learning", icon: BookOpen, section: "personal" },
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  mobileOpen: boolean;
  onToggleMobile: (open: boolean) => void;
  progressPercent: number;
  currentLevel: string;
}

export function BrandMark() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_20px_-4px_rgba(139,92,246,0.75)]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M5 7l7-4 7 4v10l-7 4-7-4V7z" strokeLinejoin="round" />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="font-[var(--font-display)] text-[17px] font-bold tracking-[0.06em] text-white">
        EDITVERSE
      </span>
    </span>
  );
}

export function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onToggleMobile,
  progressPercent,
  currentLevel,
}: SidebarProps) {
  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onToggleMobile(false);
  };

  const renderGroup = (title: string, items: NavItem[]) => (
    <div className="mb-6">
      <p className="mb-2 px-3 text-[12px] font-medium text-[#7C859C]">{title}</p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? "bg-[#171A26] text-white shadow-[inset_0_0_0_1px_rgba(139,92,246,0.38)]"
                    : "text-[#A0A8BD] hover:bg-[#12151F] hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={`h-[17px] w-[17px] shrink-0 transition-colors ${
                    isActive ? "text-[#A78BFA]" : "text-[#6D768E] group-hover:text-[#A78BFA]"
                  }`}
                  strokeWidth={1.8}
                />
                <span className="truncate">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B0D13] border-r border-[#1C2030]">
      <div className="flex h-16 shrink-0 items-center justify-between px-5 border-b border-[#161926]">
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="flex items-center focus-visible:outline-none rounded-md"
          aria-label="Go to EDITVERSE Home"
        >
          <BrandMark />
        </button>
        <button
          type="button"
          onClick={() => onToggleMobile(false)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-[#171A26] hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Primary">
        {renderGroup("Curriculum", NAV_ITEMS.filter((i) => i.section === "learn"))}
        {renderGroup("Studio Tools", NAV_ITEMS.filter((i) => i.section === "tools"))}
        {renderGroup("Progress", NAV_ITEMS.filter((i) => i.section === "personal"))}
      </nav>

      <div className="shrink-0 p-4 border-t border-[#161926]">
        <button
          type="button"
          onClick={() => handleSelect("learning")}
          className="w-full rounded-xl bg-[#11141E] p-3.5 text-left border border-[#1E2333] hover:border-[#8B5CF6]/45 transition-colors"
        >
          <div className="flex items-center justify-between text-[12px] text-[#94A3B8]">
            <span>{currentLevel} Track</span>
            <span className="font-mono tabular-nums text-[#E2E8F0]">{progressPercent}%</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1E2436]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(2, progressPercent))}%` }}
            />
          </div>
          <p className="mt-2 text-[12px] text-[#7E879E]">Open My Learning dashboard</p>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet compact top bar (56px keeps mobile sticky area minimal) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-4 border-b border-[#1C2030] bg-[#08090D]/92 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center"
          aria-label="EDITVERSE Home"
        >
          <BrandMark />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("ai")}
            className="rounded-lg bg-[#151824] px-3 py-1.5 text-[13px] font-medium text-[#E2E8F0] border border-[#242A3D] whitespace-nowrap shrink-0 hover:border-[#8B5CF6]/50"
          >
            AI Tutor
          </button>
          <button
            type="button"
            onClick={() => onToggleMobile(true)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#CBD5E1] hover:bg-[#151824] hover:text-white"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[252px]">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => onToggleMobile(false)}
            aria-label="Dismiss menu overlay"
          />
          <div className="fixed inset-y-0 left-0 w-[272px] max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

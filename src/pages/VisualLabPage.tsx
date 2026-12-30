import { useState } from "react";
import { ColorGradingLab } from "../components/lab/ColorGradingLab";
import { KeyframeLab } from "../components/lab/KeyframeLab";
import { TimelineLab } from "../components/lab/TimelineLab";
import { TransitionLab } from "../components/lab/TransitionLab";

type LabModuleId = "timelines" | "keyframes" | "transitions" | "color";

const MODULES: Array<{ id: LabModuleId; label: string; summary: string }> = [
  {
    id: "timelines",
    label: "Editing Timelines",
    summary: "Compare Hard Cuts, J-Cuts, and L-Cuts across picture and audio lanes.",
  },
  {
    id: "keyframes",
    label: "Keyframes & Easing",
    summary: "Test linear vs. cubic Bezier velocity graphs with live motion playback.",
  },
  {
    id: "transitions",
    label: "Transitions",
    summary: "Scrub through cross dissolves, dips to black, whip pans, and edge wipes.",
  },
  {
    id: "color",
    label: "Color Grading",
    summary: "Adjust exposure, contrast, saturation, and balance while reading the RGB parade.",
  },
];

export function VisualLabPage() {
  const [activeTab, setActiveTab] = useState<LabModuleId>("timelines");
  const current = MODULES.find((m) => m.id === activeTab) ?? MODULES[0];

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="border-b border-[#1A1E2C] pb-8">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
          Visual Learning Lab
        </h1>
        <p className="mt-2 max-w-[65ch] text-[15px] text-[#94A3B8]">
          Hands-on visual diagrams built to make core editing concepts intuitive before you step
          into a full non-linear editor.
        </p>
      </div>

      {/* Module Switcher */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#0F1117] p-1 border border-[#1E2333]"
          role="tablist"
          aria-label="Visual learning modules"
        >
          {MODULES.map((mod) => {
            const active = activeTab === mod.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(mod.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#1E2233] text-white shadow-sm"
                    : "text-[#8E96AD] hover:text-white"
                }`}
              >
                {mod.label}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-[#8E96AD]">{current.summary}</p>
      </div>

      {/* Active Interactive Sandbox */}
      <div className="mt-8">
        {activeTab === "timelines" && <TimelineLab />}
        {activeTab === "keyframes" && <KeyframeLab />}
        {activeTab === "transitions" && <TransitionLab />}
        {activeTab === "color" && <ColorGradingLab />}
      </div>
    </div>
  );
}

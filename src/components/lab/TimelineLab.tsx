import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type CutType = "hard" | "jcut" | "lcut";

const CUT_META: Record<
  CutType,
  {
    label: string;
    subtitle: string;
    explanation: string;
    audioSplit: number; // % along timeline where audio cuts
    videoSplit: number; // % along timeline where video cuts
  }
> = {
  hard: {
    label: "Hard Cut",
    subtitle: "Synchronized transition",
    explanation:
      "Video and audio switch at the exact same frame (5.0s). Ideal for brisk pacing, rhythmic montage beats, or abrupt comedic contrast.",
    audioSplit: 50,
    videoSplit: 50,
  },
  jcut: {
    label: "J-Cut",
    subtitle: "Audio leads the visual",
    explanation:
      "Incoming Clip B audio begins 1.5s before Video B appears, drawing the audience naturally into the next scene before they see it.",
    audioSplit: 35,
    videoSplit: 50,
  },
  lcut: {
    label: "L-Cut",
    subtitle: "Audio trails into next shot",
    explanation:
      "Clip A dialogue lingers 1.5s beneath Video B. Essential for documentary storytelling and holding on a listener's facial reaction.",
    audioSplit: 65,
    videoSplit: 50,
  },
};

export function TimelineLab() {
  const [cutType, setCutType] = useState<CutType>("jcut");
  const [playhead, setPlayhead] = useState(42);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setPlayhead((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return Number((prev + 0.8).toFixed(1));
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [playing]);

  const meta = CUT_META[cutType];
  const seconds = ((playhead / 100) * 10).toFixed(1);
  const activeVideo = playhead < meta.videoSplit ? "Scene A (Speaker)" : "Scene B (Wide City)";
  const activeAudio = playhead < meta.audioSplit ? "Dialogue A" : "City Rain & Ambience B";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      {/* Interactive Stage */}
      <div className="lg:col-span-8 card-surface rounded-2xl p-6 flex flex-col justify-between gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Timeline Cut Geometry</h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Scrub the playhead across 10 seconds to compare when audio and picture switch.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-sm tabular-nums text-[#E2E8F0] bg-[#141721] px-3 py-1.5 rounded-lg border border-[#24293B]">
            <span>00:00:{seconds.padStart(4, "0")}</span>
          </div>
        </div>

        {/* Active Output Monitor Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#090B10] border border-[#1E2333] p-4">
            <p className="text-xs text-[#7E879E]">Picture Monitor Output</p>
            <p
              className={`mt-1.5 text-sm font-semibold ${
                playhead < meta.videoSplit ? "text-[#C4B5FD]" : "text-[#93C5FD]"
              }`}
            >
              {activeVideo}
            </p>
          </div>
          <div className="rounded-xl bg-[#090B10] border border-[#1E2333] p-4">
            <p className="text-xs text-[#7E879E]">Audio Bus Output</p>
            <p
              className={`mt-1.5 text-sm font-semibold ${
                playhead < meta.audioSplit ? "text-[#C4B5FD]" : "text-[#93C5FD]"
              }`}
            >
              {activeAudio}
            </p>
          </div>
        </div>

        {/* Multi-Track Timeline Canvas */}
        <div className="relative rounded-xl bg-[#090B10] border border-[#1E2333] p-4 pt-9 select-none overflow-hidden">
          {/* Time Ruler */}
          <div className="absolute top-0 left-4 right-4 flex justify-between border-b border-[#1D2232] py-2 font-mono text-[11px] tabular-nums text-[#6D768E]">
            {[0, 2, 4, 6, 8, 10].map((sec) => (
              <span key={sec}>{sec}s</span>
            ))}
          </div>

          {/* Video Track V1 */}
          <div className="mb-3">
            <div className="mb-1.5 flex items-center justify-between text-[12px] text-[#7E879E]">
              <span className="font-mono">V1 · Picture</span>
              <span>Cut at {((meta.videoSplit / 100) * 10).toFixed(1)}s</span>
            </div>
            <div className="relative flex h-12 w-full overflow-hidden rounded-lg">
              <div
                className="flex items-center px-3 text-xs font-medium text-white bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] border-r-2 border-[#090B10]"
                style={{ width: `${meta.videoSplit}%` }}
              >
                <span className="truncate">Clip A · Studio</span>
              </div>
              <div
                className="flex items-center px-3 text-xs font-medium text-white bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]"
                style={{ width: `${100 - meta.videoSplit}%` }}
              >
                <span className="truncate">Clip B · Street</span>
              </div>
            </div>
          </div>

          {/* Audio Track A1 */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[12px] text-[#7E879E]">
              <span className="font-mono">A1 · Sound</span>
              <span>Cut at {((meta.audioSplit / 100) * 10).toFixed(1)}s</span>
            </div>
            <div className="relative flex h-12 w-full overflow-hidden rounded-lg">
              <div
                className="relative flex items-center px-3 text-xs font-medium text-[#EDE9FE] bg-[#4C1D95]/75 border-r-2 border-[#090B10] overflow-hidden"
                style={{ width: `${meta.audioSplit}%` }}
              >
                <span className="relative z-10 truncate">Audio A · Voice</span>
                <div className="absolute inset-x-0 bottom-0 flex h-5 items-end gap-[3px] px-2 opacity-40">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t bg-[#DDD6FE]"
                      style={{ height: `${25 + ((i * 37) % 70)}%` }}
                    />
                  ))}
                </div>
              </div>
              <div
                className="relative flex items-center px-3 text-xs font-medium text-[#DBEAFE] bg-[#1E3A8A]/80 overflow-hidden"
                style={{ width: `${100 - meta.audioSplit}%` }}
              >
                <span className="relative z-10 truncate">Audio B · Ambience</span>
                <div className="absolute inset-x-0 bottom-0 flex h-5 items-end gap-[3px] px-2 opacity-40">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t bg-[#BFDBFE]"
                      style={{ height: `${20 + ((i * 23) % 65)}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Playhead Line */}
          <div
            className="pointer-events-none absolute top-6 bottom-2 w-[2px] bg-[#F4F5F8] shadow-[0_0_12px_rgba(167,139,250,0.9)]"
            style={{ left: `calc(1rem + (100% - 2rem) * ${playhead / 100})` }}
          >
            <div className="h-3 w-3 -translate-x-[5px] rounded-b-sm bg-[#A78BFA]" />
          </div>
        </div>

        {/* Scrubber & Playback */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (playhead >= 100) setPlayhead(0);
                setPlaying((p) => !p);
              }}
              className="flex h-10 items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setPlayhead(0);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] border border-[#242A3D] hover:border-[#8B5CF6]/50 hover:text-white transition-colors"
              aria-label="Reset playhead"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label htmlFor="timeline-scrub" className="sr-only">
              Playhead position in seconds
            </label>
            <input
              id="timeline-scrub"
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={playhead}
              onChange={(e) => {
                setPlaying(false);
                setPlayhead(Number(e.target.value));
              }}
              className="studio-slider"
            />
          </div>
        </div>
      </div>

      {/* Control & Concept Deck */}
      <div className="lg:col-span-4 card-surface rounded-2xl p-6 flex flex-col justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#A78BFA]">Select Edit Technique</p>
          <div className="mt-3 space-y-2">
            {(["hard", "jcut", "lcut"] as CutType[]).map((type) => {
              const active = cutType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setCutType(type);
                    setPlayhead(type === "jcut" ? 42 : type === "lcut" ? 58 : 50);
                  }}
                  className={`w-full rounded-xl px-4 py-3 text-left border transition-colors ${
                    active
                      ? "bg-[#1A1D2B] border-[#8B5CF6]/60 text-white"
                      : "bg-[#0B0D13] border-[#1E2333] text-[#94A3B8] hover:border-[#30374F] hover:text-white"
                  }`}
                >
                  <div className="text-sm font-semibold">{CUT_META[type].label}</div>
                  <div className="mt-0.5 text-xs text-[#7E879E]">{CUT_META[type].subtitle}</div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#1D2232]">
            <h4 className="text-sm font-semibold text-white">Why editors use {meta.label}s</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A0A8BD]">{meta.explanation}</p>
          </div>
        </div>

        <div className="text-xs text-[#7E879E] pt-4 border-t border-[#1D2232]">
          Pro tip: Hold <span className="font-mono text-[#E2E8F0]">Alt</span> (Windows) or{" "}
          <span className="font-mono text-[#E2E8F0]">Option</span> (macOS) while dragging an edit edge
          in Premiere Pro or Resolve to unlink audio and shape J/L cuts instantly.
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { MEDIA_ASSETS } from "../../data/assets";

type TransitionType = "dissolve" | "dipBlack" | "whipPan" | "wipe";

const TRANSITION_INFO: Record<
  TransitionType,
  { name: string; usage: string; tip: string }
> = {
  dissolve: {
    name: "Cross Dissolve",
    usage: "Softly blends opacity between two scenes to suggest elapsed time or emotional connection.",
    tip: "Avoid overusing dissolves on dialogue cuts—save them for montage or time jumps.",
  },
  dipBlack: {
    name: "Dip to Black",
    usage: "Fades Shot A down to pure black before lifting Shot B. Signals a clear chapter break.",
    tip: "Hold at least 6–12 frames of true darkness so the eye resets calmly.",
  },
  whipPan: {
    name: "Whip Pan Slide",
    usage: "Translates both clips rapidly across the frame horizontally, creating energetic spatial continuity.",
    tip: "Add directional motion blur peaks right at the 50% midpoint for realism.",
  },
  wipe: {
    name: "Edge Wipe",
    usage: "Reveals Shot B progressively across Shot A—ideal for matched before/after comparisons or pillars.",
    tip: "Pair subtle wipes with a moving foreground subject to hide the transition seam.",
  },
};

export function TransitionLab() {
  const [type, setType] = useState<TransitionType>("dissolve");
  const [progress, setProgress] = useState(50);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 1.5;
      });
    }, 28);
    return () => window.clearInterval(id);
  }, [playing]);

  const t = progress / 100;
  const info = TRANSITION_INFO[type];

  const shotAStyle: React.CSSProperties =
    type === "whipPan"
      ? {
          transform: `translateX(${-t * 100}%)`,
          filter: `blur(${Math.sin(t * Math.PI) * 10}px)`,
        }
      : type === "dipBlack"
      ? { opacity: t < 0.5 ? 1 - t * 2 : 0 }
      : { opacity: 1 };

  const shotBStyle: React.CSSProperties =
    type === "dissolve"
      ? { opacity: t }
      : type === "dipBlack"
      ? { opacity: t >= 0.5 ? (t - 0.5) * 2 : 0 }
      : type === "whipPan"
      ? {
          transform: `translateX(${(1 - t) * 100}%)`,
          filter: `blur(${Math.sin(t * Math.PI) * 10}px)`,
        }
      : { clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-8 card-surface rounded-2xl p-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Interactive Transition Monitor</h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Drag the blend slider to inspect how Shot A hands off the frame to Shot B.
            </p>
          </div>
          <span className="font-mono text-sm tabular-nums text-[#E2E8F0] bg-[#141721] px-3 py-1.5 rounded-lg border border-[#24293B]">
            Blend: {Math.round(progress)}%
          </span>
        </div>

        {/* Transition Viewport */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black border border-[#1E2333]">
          <img
            src={MEDIA_ASSETS.twilightStreet}
            alt="Shot A twilight street"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
            style={shotAStyle}
          />
          <img
            src={MEDIA_ASSETS.alpineRidge}
            alt="Shot B alpine ridge"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
            style={shotBStyle}
          />
          {type === "wipe" && (
            <div
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#A78BFA] shadow-[0_0_12px_rgba(167,139,250,0.9)]"
              style={{ left: `${progress}%` }}
            />
          )}
          <div className="absolute bottom-3 left-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Shot A: Blue Hour Street
          </div>
          <div className="absolute bottom-3 right-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Shot B: Alpine Dusk
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (progress >= 100) setProgress(0);
                setPlaying((p) => !p);
              }}
              className="flex h-10 items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause" : "Preview"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setProgress(0);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] border border-[#242A3D] hover:border-[#8B5CF6]/50 hover:text-white"
              aria-label="Reset transition"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label htmlFor="trans-scrub" className="sr-only">
              Transition progress percentage
            </label>
            <input
              id="trans-scrub"
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => {
                setPlaying(false);
                setProgress(Number(e.target.value));
              }}
              className="studio-slider"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 card-surface rounded-2xl p-6 flex flex-col justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#A78BFA]">Transition Type</p>
          <div className="mt-3 space-y-2">
            {(Object.keys(TRANSITION_INFO) as TransitionType[]).map((key) => {
              const active = type === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setType(key);
                    setProgress(0);
                    setPlaying(true);
                  }}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium border transition-colors ${
                    active
                      ? "bg-[#1A1D2B] border-[#8B5CF6]/60 text-white"
                      : "bg-[#0B0D13] border-[#1E2333] text-[#94A3B8] hover:border-[#30374F] hover:text-white"
                  }`}
                >
                  {TRANSITION_INFO[key].name}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#1D2232]">
            <h4 className="text-sm font-semibold text-white">When to use {info.name}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A0A8BD]">{info.usage}</p>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#7E879E] pt-4 border-t border-[#1D2232]">
          {info.tip}
        </p>
      </div>
    </div>
  );
}

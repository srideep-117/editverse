import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type EasingPreset = "linear" | "easeIn" | "easeOut" | "easeInOut" | "snappy";

interface CurveSpec {
  label: string;
  cp1: [number, number];
  cp2: [number, number];
  description: string;
  fn: (t: number) => number;
}

const CURVES: Record<EasingPreset, CurveSpec> = {
  linear: {
    label: "Linear",
    cp1: [0.33, 0.33],
    cp2: [0.66, 0.66],
    description: "Constant speed from start to finish. Useful for slow zooms or mechanical pans, but titles feel rigid.",
    fn: (t) => t,
  },
  easeIn: {
    label: "Ease In",
    cp1: [0.65, 0],
    cp2: [0.9, 0.4],
    description: "Starts gently and accelerates toward the exit frame. Great for whipping elements off-screen.",
    fn: (t) => t * t * t,
  },
  easeOut: {
    label: "Ease Out",
    cp1: [0.1, 0.6],
    cp2: [0.35, 1],
    description: "Enters fast and decelerates into a clean rest. The go-to curve for incoming lower thirds and UI cards.",
    fn: (t) => 1 - Math.pow(1 - t, 3),
  },
  easeInOut: {
    label: "Easy Ease",
    cp1: [0.42, 0],
    cp2: [0.58, 1],
    description: "Smooth acceleration and gentle landing. Classic balanced movement for camera moves and scale ramps.",
    fn: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  },
  snappy: {
    label: "Snappy Bezier",
    cp1: [0.16, 1],
    cp2: [0.3, 1],
    description: "Explosive initial burst with a long, refined settle. Favored in modern creator motion graphics and speed ramps.",
    fn: (t) => 1 - Math.pow(1 - t, 5),
  },
};

export function KeyframeLab() {
  const [preset, setPreset] = useState<EasingPreset>("snappy");
  const [durationSec, setDurationSec] = useState(1.6);
  const [progress, setProgress] = useState(0.5);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let frameId = 0;
    let start = performance.now() - progress * durationSec * 1000;

    const tick = (now: number) => {
      const elapsed = (now - start) / (durationSec * 1000);
      if (elapsed >= 1) {
        setProgress(1);
        setPlaying(false);
        return;
      }
      setProgress(elapsed);
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [playing, durationSec]);

  const spec = CURVES[preset];
  const eased = spec.fn(progress);

  // SVG coordinates (0..220 wide, 16..156 high inverted Y)
  const toX = (t: number) => 20 + t * 200;
  const toY = (v: number) => 160 - v * 136;

  const pathD = `M ${toX(0)} ${toY(0)} C ${toX(spec.cp1[0])} ${toY(spec.cp1[1])}, ${toX(spec.cp2[0])} ${toY(spec.cp2[1])}, ${toX(1)} ${toY(1)}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-8 card-surface rounded-2xl p-6 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Keyframe Velocity & Easing Curve</h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Compare raw time progress against eased visual motion between Keyframe A and Keyframe B.
            </p>
          </div>
          <span className="font-mono text-sm tabular-nums text-[#E2E8F0] bg-[#141721] px-3 py-1.5 rounded-lg border border-[#24293B]">
            Position: {Math.round(eased * 100)}%
          </span>
        </div>

        {/* Live Motion Stage */}
        <div className="rounded-xl bg-[#090B10] border border-[#1E2333] p-5">
          <div className="flex items-center justify-between text-xs text-[#7E879E] mb-3">
            <span>KF A (0%)</span>
            <span>Motion Preview Track</span>
            <span>KF B (100%)</span>
          </div>
          <div className="relative h-16 rounded-lg bg-[#11141E] border border-[#1D2232] overflow-hidden flex items-center px-3">
            <div className="relative h-10 w-full flex items-center">
              <div className="absolute inset-x-0 h-[1px] bg-[#252B3F]" />
              <div
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-xs font-mono font-semibold text-white shadow-[0_0_24px_-2px_rgba(139,92,246,0.75)]"
                style={{
                  position: "absolute",
                  left: `calc(${eased * 100}% - ${eased * 40}px)`,
                }}
              >
                KF
              </div>
            </div>
          </div>

          {/* Linear comparison rail */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] text-[#6D768E] mb-1.5">
              <span>Linear Reference</span>
              <span className="font-mono tabular-nums">{(progress * durationSec).toFixed(2)}s / {durationSec.toFixed(1)}s</span>
            </div>
            <div className="relative h-2 rounded-full bg-[#171B27]">
              <div
                className="h-full rounded-full bg-[#3B82F6]/60"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Graph Plot */}
        <div className="rounded-xl bg-[#090B10] border border-[#1E2333] p-4 flex items-center justify-center">
          <svg viewBox="0 0 240 180" className="w-full max-w-[440px] h-auto" role="img" aria-label={`${spec.label} easing graph`}>
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <line
                key={`h-${g}`}
                x1={toX(0)}
                y1={toY(g)}
                x2={toX(1)}
                y2={toY(g)}
                stroke="#1B2030"
                strokeWidth="1"
              />
            ))}
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <line
                key={`v-${g}`}
                x1={toX(g)}
                y1={toY(0)}
                x2={toX(g)}
                y2={toY(1)}
                stroke="#1B2030"
                strokeWidth="1"
              />
            ))}

            {/* Linear dashed reference */}
            <line
              x1={toX(0)}
              y1={toY(0)}
              x2={toX(1)}
              y2={toY(1)}
              stroke="#334155"
              strokeDasharray="4 4"
              strokeWidth="1.2"
            />

            {/* Bezier handles */}
            <line
              x1={toX(0)}
              y1={toY(0)}
              x2={toX(spec.cp1[0])}
              y2={toY(spec.cp1[1])}
              stroke="#6366F1"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <line
              x1={toX(1)}
              y1={toY(1)}
              x2={toX(spec.cp2[0])}
              y2={toY(spec.cp2[1])}
              stroke="#6366F1"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            <circle cx={toX(spec.cp1[0])} cy={toY(spec.cp1[1])} r="3.5" fill="#818CF8" />
            <circle cx={toX(spec.cp2[0])} cy={toY(spec.cp2[1])} r="3.5" fill="#818CF8" />

            {/* Easing curve */}
            <path d={pathD} fill="none" stroke="url(#curveGrad)" strokeWidth="3" strokeLinecap="round" />

            {/* Live marker */}
            <line
              x1={toX(progress)}
              y1={toY(0)}
              x2={toX(progress)}
              y2={toY(eased)}
              stroke="#A78BFA"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
            <circle
              cx={toX(progress)}
              cy={toY(eased)}
              r="5.5"
              fill="#F4F5F8"
              stroke="#8B5CF6"
              strokeWidth="2.5"
            />

            {/* Axes labels */}
            <text x="20" y="175" fill="#6D768E" fontSize="9" fontFamily="JetBrains Mono">Time (0s)</text>
            <text x="180" y="175" fill="#6D768E" fontSize="9" fontFamily="JetBrains Mono">Time ({durationSec.toFixed(1)}s)</text>

            <defs>
              <linearGradient id="curveGrad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (progress >= 1) setProgress(0);
                setPlaying((p) => !p);
              }}
              className="flex h-10 items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause" : "Animate"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setProgress(0);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] border border-[#242A3D] hover:border-[#8B5CF6]/50 hover:text-white"
              aria-label="Reset animation"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 min-w-[180px]">
            <label htmlFor="kf-scrub" className="sr-only">
              Scrub keyframe progress
            </label>
            <input
              id="kf-scrub"
              type="range"
              min={0}
              max={1}
              step={0.01}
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

      {/* Controls Deck */}
      <div className="lg:col-span-4 card-surface rounded-2xl p-6 flex flex-col justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-[#A78BFA]">Interpolation Curve</p>
          <div className="mt-3 grid grid-cols-1 gap-2">
            {(Object.keys(CURVES) as EasingPreset[]).map((key) => {
              const active = preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPreset(key);
                    setProgress(0);
                    setPlaying(true);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium border transition-colors ${
                    active
                      ? "bg-[#1A1D2B] border-[#8B5CF6]/60 text-white"
                      : "bg-[#0B0D13] border-[#1E2333] text-[#94A3B8] hover:border-[#30374F] hover:text-white"
                  }`}
                >
                  <span>{CURVES[key].label}</span>
                  <span className="font-mono text-[11px] text-[#7E879E]">
                    ({CURVES[key].cp1[0]}, {CURVES[key].cp1[1]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#1D2232]">
            <div className="flex items-center justify-between text-xs text-[#A0A8BD] mb-2">
              <label htmlFor="kf-duration">Animation Duration</label>
              <span className="font-mono tabular-nums text-white">{durationSec.toFixed(1)}s</span>
            </div>
            <input
              id="kf-duration"
              type="range"
              min={0.6}
              max={3.0}
              step={0.1}
              value={durationSec}
              onChange={(e) => setDurationSec(Number(e.target.value))}
              className="studio-slider"
            />
          </div>

          <div className="mt-6 pt-5 border-t border-[#1D2232]">
            <h4 className="text-sm font-semibold text-white">{spec.label} Feel</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A0A8BD]">{spec.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

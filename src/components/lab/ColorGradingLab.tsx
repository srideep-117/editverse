import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { MEDIA_ASSETS } from "../../data/assets";

interface GradePreset {
  id: string;
  label: string;
  exposure: number;
  contrast: number;
  saturation: number;
  warmth: number;
}

const PRESETS: GradePreset[] = [
  { id: "neutral", label: "Balanced Rec.709", exposure: 100, contrast: 100, saturation: 100, warmth: 0 },
  { id: "log", label: "Flat Log Preview", exposure: 108, contrast: 72, saturation: 58, warmth: 0 },
  { id: "cinema", label: "Twilight Cinema", exposure: 96, contrast: 122, saturation: 112, warmth: -18 },
  { id: "amber", label: "Golden Film Print", exposure: 102, contrast: 118, saturation: 116, warmth: 26 },
  { id: "mono", label: "Monochrome Silver", exposure: 98, contrast: 130, saturation: 0, warmth: 0 },
];

export function ColorGradingLab() {
  const [exposure, setExposure] = useState(100);
  const [contrast, setContrast] = useState(112);
  const [saturation, setSaturation] = useState(106);
  const [warmth, setWarmth] = useState(0);
  const [showOriginal, setShowOriginal] = useState(false);

  const applyPreset = (preset: GradePreset) => {
    setExposure(preset.exposure);
    setContrast(preset.contrast);
    setSaturation(preset.saturation);
    setWarmth(preset.warmth);
    setShowOriginal(false);
  };

  const reset = () => {
    applyPreset(PRESETS[0]);
  };

  const activeExposure = showOriginal ? 100 : exposure;
  const activeContrast = showOriginal ? 100 : contrast;
  const activeSaturation = showOriginal ? 100 : saturation;
  const activeWarmth = showOriginal ? 0 : warmth;

  const filterValue = `brightness(${activeExposure}%) contrast(${activeContrast}%) saturate(${activeSaturation}%) sepia(${Math.max(
    0,
    activeWarmth * 0.6
  )}%) hue-rotate(${activeWarmth < 0 ? activeWarmth * 0.7 : 0}deg)`;

  // Derive responsive RGB Parade bars matching current grading sliders
  const rGain = Math.min(95, Math.max(12, 48 + (activeExposure - 100) * 0.8 + activeWarmth * 0.75));
  const gGain = Math.min(95, Math.max(12, 48 + (activeExposure - 100) * 0.8 + (activeContrast - 100) * 0.15));
  const bGain = Math.min(95, Math.max(12, 50 + (activeExposure - 100) * 0.8 - activeWarmth * 0.75));
  const spread = Math.max(14, (activeContrast / 100) * 32);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-8 card-surface rounded-2xl p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Primary Color Correction Stage</h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Adjust exposure, contrast, saturation, and balance while watching the live RGB parade.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowOriginal((v) => !v)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap ${
                showOriginal
                  ? "bg-[#8B5CF6] border-[#8B5CF6] text-white"
                  : "bg-[#151824] border-[#242A3D] text-[#CBD5E1] hover:border-[#8B5CF6]/50"
              }`}
            >
              {showOriginal ? "Showing Original" : "Bypass Grade"}
            </button>
            <button
              type="button"
              onClick={reset}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#151824] border border-[#242A3D] text-[#CBD5E1] hover:text-white hover:border-[#8B5CF6]/50"
              aria-label="Reset color grade"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cinema Reference Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#1E2333] bg-black">
          <img
            src={MEDIA_ASSETS.alpineRidge}
            alt="Alpine ridge color grading reference frame"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-[filter] duration-100"
            style={{ filter: filterValue }}
          />
          <div className="absolute top-3 left-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {showOriginal ? "Original Source" : "Active Grade"}
          </div>
        </div>

        {/* Live RGB Parade Scope */}
        <div className="rounded-xl bg-[#090B10] border border-[#1E2333] p-4">
          <div className="mb-2 flex items-center justify-between text-[12px] text-[#7E879E]">
            <span>Simulated RGB Parade Scope</span>
            <span className="font-mono tabular-nums">
              R {Math.round(rGain)} · G {Math.round(gGain)} · B {Math.round(bGain)}
            </span>
          </div>
          <svg viewBox="0 0 360 90" className="w-full h-[84px]" role="img" aria-label="RGB parade color scope">
            {[15, 45, 75].map((y) => (
              <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#1B2030" strokeWidth="1" />
            ))}
            {[
              { color: "#F87171", offset: 12, center: 90 - rGain * 0.72, label: "R" },
              { color: "#4ADE80", offset: 128, center: 90 - gGain * 0.72, label: "G" },
              { color: "#60A5FA", offset: 244, center: 90 - bGain * 0.72, label: "B" },
            ].map((ch) => (
              <g key={ch.label}>
                {Array.from({ length: 18 }).map((_, i) => {
                  const wobble = Math.sin(i * 0.8 + activeSaturation * 0.04) * (spread * 0.45);
                  const h = Math.max(8, spread * 0.75 + Math.abs(Math.cos(i * 1.1)) * 12);
                  const y = Math.min(82 - h, Math.max(6, ch.center + wobble - h / 2));
                  return (
                    <rect
                      key={i}
                      x={ch.offset + i * 5.6}
                      y={y}
                      width="3.6"
                      height={h}
                      rx="1"
                      fill={ch.color}
                      fillOpacity="0.62"
                    />
                  );
                })}
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Grading Controls */}
      <div className="lg:col-span-4 card-surface rounded-2xl p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-medium text-[#A78BFA] mb-2.5">Look Presets</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="rounded-lg bg-[#141721] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] border border-[#23283B] hover:border-[#8B5CF6]/55 hover:text-white transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#1D2232]">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="cg-exposure" className="text-[#CBD5E1]">Exposure / Gain</label>
                <span className="font-mono tabular-nums text-[#94A3B8]">{exposure}%</span>
              </div>
              <input
                id="cg-exposure"
                type="range"
                min={65}
                max={140}
                value={exposure}
                onChange={(e) => setExposure(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="cg-contrast" className="text-[#CBD5E1]">Contrast</label>
                <span className="font-mono tabular-nums text-[#94A3B8]">{contrast}%</span>
              </div>
              <input
                id="cg-contrast"
                type="range"
                min={60}
                max={160}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="cg-saturation" className="text-[#CBD5E1]">Saturation</label>
                <span className="font-mono tabular-nums text-[#94A3B8]">{saturation}%</span>
              </div>
              <input
                id="cg-saturation"
                type="range"
                min={0}
                max={180}
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="cg-warmth" className="text-[#CBD5E1]">Temperature (Cool ↔ Warm)</label>
                <span className="font-mono tabular-nums text-[#94A3B8]">
                  {warmth > 0 ? `+${warmth}` : warmth}
                </span>
              </div>
              <input
                id="cg-warmth"
                type="range"
                min={-40}
                max={40}
                value={warmth}
                onChange={(e) => setWarmth(Number(e.target.value))}
                className="studio-slider"
              />
            </div>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#7E879E] pt-4 border-t border-[#1D2232]">
          Always balance exposure and neutral whites first (primary node) before pushing creative
          temperature or film contrast.
        </p>
      </div>
    </div>
  );
}

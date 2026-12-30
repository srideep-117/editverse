import { useState } from "react";
import { Film } from "lucide-react";

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  accentHue?: "purple" | "blue" | "violet";
}

const ACCENT_GRADIENTS: Record<"purple" | "blue" | "violet", string> = {
  purple: "from-[#171229] via-[#0F1220] to-[#0A0C14]",
  blue: "from-[#0E182D] via-[#0F1220] to-[#0A0C14]",
  violet: "from-[#1C1330] via-[#101322] to-[#0A0C14]",
};

export function MediaFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  fallbackLabel,
  accentHue = "purple",
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${ACCENT_GRADIENTS[accentHue]} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 25%, rgba(139,92,246,0.35), transparent 55%), radial-gradient(circle at 75% 80%, rgba(59,130,246,0.28), transparent 50%)",
          }}
        />
        <Film className="relative z-10 mb-2 h-7 w-7 text-[#A78BFA]/70" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="relative z-10 max-w-[80%] text-center text-xs font-medium tracking-wide text-[#CBD5E1]/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0C0E14] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

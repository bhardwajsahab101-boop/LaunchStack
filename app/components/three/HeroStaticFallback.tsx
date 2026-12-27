"use client";

export default function HeroStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl border border-[#C9A24D]/20 bg-[#111114]"
    >
      {/* Subtle architectural concentric gold rings & obsidian monolith */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(201,162,77,0.14),transparent_65%)]" />
      <svg
        viewBox="0 0 400 400"
        className="w-72 h-72 sm:w-80 sm:h-80 opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="200" cy="200" r="145" stroke="#C9A24D" strokeOpacity="0.22" strokeWidth="1" />
        <circle
          cx="200"
          cy="200"
          r="110"
          stroke="#E5C883"
          strokeOpacity="0.38"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <polygon
          points="200,72 308,136 308,264 200,328 92,264 92,136"
          fill="#18181C"
          stroke="#C9A24D"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <polygon
          points="200,112 276,156 276,244 200,288 124,244 124,156"
          fill="#09090B"
          stroke="#E5C883"
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <line x1="200" y1="72" x2="200" y2="328" stroke="#C9A24D" strokeOpacity="0.25" />
        <line x1="92" y1="136" x2="308" y2="264" stroke="#C9A24D" strokeOpacity="0.2" />
        <line x1="308" y1="136" x2="92" y2="264" stroke="#C9A24D" strokeOpacity="0.2" />
        <circle cx="200" cy="200" r="14" fill="#C9A24D" />
      </svg>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#9C968B]">
        <span>Architectural Node</span>
        <span className="text-[#C9A24D]">Precision Stack</span>
      </div>
    </div>
  );
}

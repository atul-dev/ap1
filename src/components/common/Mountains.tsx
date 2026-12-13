/**
 * Layered Himalayan ridges, drawn in SVG so they scale and work offline.
 */
export function Mountains({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#e4eef6" />
          <stop offset="1" stopColor="#faf6ef" />
        </linearGradient>
        <linearGradient id="far" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a9c6de" />
          <stop offset="1" stopColor="#cfdde9" />
        </linearGradient>
      </defs>
      <rect width="1200" height="320" fill="url(#sky)" />
      <circle cx="930" cy="80" r="34" fill="#f7bd4f" opacity="0.85" />
      {/* Snow peaks */}
      <path d="M0 210 L140 120 L210 160 L330 60 L420 140 L520 90 L640 170 L760 70 L860 150 L980 95 L1100 160 L1200 120 L1200 320 L0 320Z" fill="url(#far)" />
      <path d="M330 60 L300 86 L318 84 L332 96 L348 82 L362 88Z M760 70 L732 96 L752 92 L766 104 L780 92 L792 96Z M520 90 L500 108 L516 106 L528 114 L540 104Z" fill="#fbfaf7" />
      {/* Middle ridge */}
      <path d="M0 250 C120 200 220 230 320 200 C430 168 520 220 640 200 C760 180 860 220 980 196 C1080 176 1150 205 1200 195 L1200 320 L0 320Z" fill="#4f9877" opacity="0.55" />
      {/* Deodar forest ridge */}
      <path d="M0 280 C150 250 260 270 400 250 C540 232 650 268 800 254 C950 240 1060 268 1200 250 L1200 320 L0 320Z" fill="#1f4d3a" />
      {Array.from({ length: 18 }).map((_, i) => {
        const x = 30 + i * 68 + (i % 3) * 9;
        const y = 262 - ((i * 37) % 22);
        return <path key={i} d={`M${x} ${y} l9 -26 l9 26Z`} fill="#183c2e" />;
      })}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#1f4d3a" />
      <path d="M5 30 L15 15 L20 22 L26 11 L35 30Z" fill="#aed4c0" />
      <path d="M26 11 L22.5 17 L25 16 L26.5 18 L28 16 L29.5 17Z M15 15 L12.5 19 L14.5 18.5 L15.8 20 L17 18.5Z" fill="#fbfaf7" />
      <circle cx="31" cy="10" r="3" fill="#f7bd4f" />
    </svg>
  );
}

export default function GISOverlay() {
  return (
    <svg
      className="absolute inset-0 h-full w-full pointer-events-none"
      viewBox="0 0 1600 900"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="gisLine" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.07" />
        </linearGradient>
      </defs>

      {/* Contour Lines */}

      <path
        d="M-100 180 C200 120 500 260 820 180 C1120 120 1400 220 1750 150"
        fill="none"
        stroke="url(#gisLine)"
        strokeWidth="2"
      />

      <path
        d="M-100 260 C250 190 520 320 860 250 C1180 180 1420 300 1750 240"
        fill="none"
        stroke="url(#gisLine)"
        strokeWidth="2"
      />

      <path
        d="M-100 340 C220 280 560 410 880 330 C1200 260 1450 360 1750 320"
        fill="none"
        stroke="url(#gisLine)"
        strokeWidth="2"
      />

      <path
        d="M-100 430 C250 360 620 470 980 420 C1280 380 1500 460 1750 410"
        fill="none"
        stroke="url(#gisLine)"
        strokeWidth="2"
      />

      {/* Flight Path */}

      <path
        d="M180 620 C500 520 900 420 1420 220"
        fill="none"
        stroke="#22d3ee"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="8 10"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="18"
          to="0"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  );
}
export default function GISOverlay() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 900 900"
      preserveAspectRatio="none"
    >
      {/* Grid */}
      <g opacity="0.18" stroke="white">

        {Array.from({ length: 15 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 60}
            y1="0"
            x2={i * 60}
            y2="900"
            strokeWidth="1"
          />
        ))}

        {Array.from({ length: 15 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 60}
            x2="900"
            y2={i * 60}
            strokeWidth="1"
          />
        ))}

      </g>

      {/* Area of Interest */}

      <polygon
        points="170,180 420,140 520,330 280,410"
        fill="rgba(16,185,129,.18)"
        stroke="#10B981"
        strokeWidth="3"
      />

      {/* Flight path */}

      <path
        d="M80 730 C220 560 380 590 720 260"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="4"
        strokeDasharray="10 10"
      />

      {/* Observation points */}

      <circle cx="230" cy="230" r="8" fill="#10B981" />
      <circle cx="360" cy="300" r="8" fill="#10B981" />
      <circle cx="470" cy="240" r="8" fill="#10B981" />
      <circle cx="610" cy="360" r="8" fill="#38BDF8" />

      {/* Contours */}

      <path
        d="M80 140
           C180 110 290 180 420 160
           S650 190 810 120"
        stroke="white"
        strokeOpacity=".35"
        strokeWidth="2"
        fill="none"
      />

      <path
        d="M40 190
           C150 170 260 220 390 210
           S650 240 850 170"
        stroke="white"
        strokeOpacity=".25"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}
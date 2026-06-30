import Image from "next/image";

export default function WorldMap() {
  return (
    <div className="relative mx-auto mt-12 h-[650px] w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-2xl">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800" />

      {/* World SVG */}
      <Image
        src="/maps/world.svg"
        alt="World map"
        fill
        priority
        className="object-contain p-10 opacity-30"
      />

      {/* Grid Overlay */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 650"
      >

        <defs>

          <linearGradient id="route" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

        </defs>

        {/* GRID */}

        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`lat-${i}`}
            x1="0"
            y1={90 + i * 70}
            x2="1200"
            y2={90 + i * 70}
            stroke="white"
            strokeOpacity=".05"
          />
        ))}

        {Array.from({ length: 13 }).map((_, i) => (
          <line
            key={`lon-${i}`}
            x1={80 + i * 80}
            y1="0"
            x2={80 + i * 80}
            y2="650"
            stroke="white"
            strokeOpacity=".05"
          />
        ))}

        {/* ROUTES */}

        <path
          d="M605 120 C520 200 530 300 675 465"
          stroke="url(#route)"
          strokeWidth="4"
          fill="none"
          strokeDasharray="12 10"
        />

        <path
          d="M605 120 C700 120 850 140 1035 170"
          stroke="url(#route)"
          strokeWidth="4"
          fill="none"
          strokeDasharray="12 10"
        />

        <path
          d="M675 465 C700 430 850 320 1035 170"
          stroke="url(#route)"
          strokeWidth="4"
          fill="none"
          strokeDasharray="12 10"
        />

        {/* GERMANY */}

        <circle
          cx="600"
          cy="120"
          r="10"
          fill="#10B981"
        />

        <circle
          cx="505"
          cy="120"
          r="18"
          fill="#10B981"
          opacity=".25"
        >
          <animate
            attributeName="r"
            values="10;22;10"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

        {/* SOUTH AFRICA */}

        <circle
          cx="675"
          cy="465"
          r="10"
          fill="#10B981"
        />

        <circle
          cx="675"
          cy="465"
          r="18"
          fill="#10B981"
          opacity=".25"
        >
          <animate
            attributeName="r"
            values="10;22;10"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

        {/* GLOBAL */}

        <circle
          cx="1035"
          cy="170"
          r="10"
          fill="#38BDF8"
        />

        <circle
          cx="1035"
          cy="170"
          r="18"
          fill="#38BDF8"
          opacity=".25"
        >
          <animate
            attributeName="r"
            values="10;22;10"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>

      </svg>

      {/* Germany */}

      <div className="absolute left-[590px] top-[175px]">

        <div className="relative">

          <span className="absolute h-10 w-10 -translate-x-3 -translate-y-3 animate-ping rounded-full bg-emerald-400 opacity-40" />

          <div className="relative h-4 w-4 rounded-full bg-emerald-400 ring-4 ring-emerald-300/30" />

        </div>

        <div className="mt-4 rounded-xl bg-white/95 p-3 shadow-lg backdrop-blur">

          <h4 className="font-semibold text-slate-900">
            🇩🇪 Germany
          </h4>

          <p className="mt-1 text-sm text-slate-600">
            Research Coordination
          </p>

        </div>

      </div>

      {/* South Africa */}

      <div className="absolute left-[648px] top-[445px]">

        <div className="relative">

          <span className="absolute h-10 w-10 -translate-x-3 -translate-y-3 animate-ping rounded-full bg-emerald-400 opacity-40" />

          <div className="relative h-4 w-4 rounded-full bg-emerald-400 ring-4 ring-emerald-300/30" />

        </div>

        <div className="mt-4 rounded-xl bg-white/95 p-3 shadow-lg backdrop-blur">

          <h4 className="font-semibold text-slate-900">
            🇿🇦 South Africa
          </h4>

          <p className="mt-1 text-sm text-slate-600">
            GIS & Environmental Intelligence
          </p>

        </div>

      </div>

      {/* Global */}

      <div className="absolute left-[900px] top-[200px]">

        <div className="relative">

          <span className="absolute h-10 w-10 -translate-x-3 -translate-y-3 animate-ping rounded-full bg-sky-400 opacity-40" />

          <div className="relative h-4 w-4 rounded-full bg-sky-400 ring-4 ring-sky-300/30" />

        </div>

        <div className="mt-4 rounded-xl bg-white/95 p-3 shadow-lg backdrop-blur">

          <h4 className="font-semibold text-slate-900">
            🌍 Global Consulting
          </h4>

          <p className="mt-1 text-sm text-slate-600">
            Remote Earth Observation Services
          </p>

        </div>

      </div>

      {/* Bottom Caption */}

      <div className="absolute bottom-8 left-8 max-w-md rounded-2xl bg-slate-950/70 p-6 backdrop-blur">

        <h3 className="text-xl font-bold text-white">
          International Collaboration
        </h3>

        <p className="mt-3 leading-7 text-slate-300">
          Delivering remote GIS, Earth Observation and environmental
          intelligence consulting across Europe, Africa and international
          projects.
        </p>

      </div>

    </div>
  );
}
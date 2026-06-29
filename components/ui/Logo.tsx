interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="42"
        height="42"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="21"
          cy="21"
          r="19"
          stroke="#10B981"
          strokeWidth="2"
        />

        <path
          d="M10 25
             C16 17 26 17 32 25"
          stroke="#10B981"
          strokeWidth="2"
          fill="none"
        />

        <path
          d="M10 19
             C16 11 26 11 32 19"
          stroke="#10B981"
          strokeWidth="2"
          fill="none"
        />

        <circle
          cx="21"
          cy="21"
          r="3"
          fill="#10B981"
        />
      </svg>

      <div>
        <div className="font-bold tracking-wide text-white">
          THAVHANA
        </div>

        <div className="text-sm tracking-[0.25em] text-emerald-400">
          SPATIAL
        </div>
      </div>
    </div>
  );
}
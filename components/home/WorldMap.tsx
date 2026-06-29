export default function WorldMap() {
  return (
    <div className="mx-auto mt-16 max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

      <div className="relative h-[520px] w-full">

        {/* Ocean */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-emerald-50" />

        {/* Latitude lines */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 520"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={70 + i * 55}
              x2="1200"
              y2={70 + i * 55}
              stroke="#CBD5E1"
              strokeWidth="1"
              opacity="0.5"
            />
          ))}

          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={100 + i * 90}
              y1="0"
              x2={100 + i * 90}
              y2="520"
              stroke="#CBD5E1"
              strokeWidth="1"
              opacity="0.4"
            />
          ))}

          {/* Europe */}
          <ellipse
            cx="470"
            cy="120"
            rx="60"
            ry="40"
            fill="#D1FAE5"
            stroke="#10B981"
          />

          {/* Africa */}
          <ellipse
            cx="520"
            cy="260"
            rx="75"
            ry="105"
            fill="#D1FAE5"
            stroke="#10B981"
          />

          {/* North America */}
          <ellipse
            cx="210"
            cy="120"
            rx="90"
            ry="60"
            fill="#E2E8F0"
          />

          {/* South America */}
          <ellipse
            cx="280"
            cy="290"
            rx="55"
            ry="90"
            fill="#E2E8F0"
          />

          {/* Asia */}
          <ellipse
            cx="760"
            cy="150"
            rx="150"
            ry="75"
            fill="#E2E8F0"
          />

          {/* Australia */}
          <ellipse
            cx="930"
            cy="340"
            rx="60"
            ry="35"
            fill="#E2E8F0"
          />

          {/* Germany */}
          <circle cx="470" cy="115" r="8" fill="#059669" />

          <text
            x="490"
            y="118"
            fontSize="18"
            fontWeight="bold"
            fill="#0F172A"
          >
            Germany
          </text>

          {/* South Africa */}
          <circle cx="530" cy="335" r="8" fill="#059669" />

          <text
            x="550"
            y="340"
            fontSize="18"
            fontWeight="bold"
            fill="#0F172A"
          >
            South Africa
          </text>

          {/* International */}
          <circle cx="760" cy="170" r="8" fill="#0EA5E9" />

          <text
            x="780"
            y="175"
            fontSize="18"
            fontWeight="bold"
            fill="#0F172A"
          >
            International Clients
          </text>

          {/* Connection lines */}
          <path
            d="M470 115 C560 110 650 120 760 170"
            fill="none"
            stroke="#10B981"
            strokeWidth="3"
            strokeDasharray="12 8"
          />

          <path
            d="M470 115 C520 170 520 240 530 335"
            fill="none"
            stroke="#10B981"
            strokeWidth="3"
            strokeDasharray="12 8"
          />

          <path
            d="M530 335 C650 320 700 260 760 170"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="3"
            strokeDasharray="12 8"
          />
        </svg>

      </div>

    </div>
  );
}
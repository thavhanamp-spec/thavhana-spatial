import Image from "next/image";
import GISOverlay from "./GISOverlay";

export default function HeroImage() {
  return (
    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
      <Image
        src="/images/hero/satellite.jpeg"
        alt="Satellite imagery"
        width={900}
        height={900}
        priority
        className="h-full w-full object-cover"
      />
      <GISOverlay />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-slate-900/35" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* HUD Card */}
      <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 p-5 backdrop-blur">
        <p className="text-xs uppercase tracking-widest text-emerald-700">
          Live Analysis
        </p>

        <h3 className="mt-2 text-lg font-bold text-slate-900">
          Forest Monitoring
        </h3>

        <p className="mt-2 text-sm text-slate-600">
          Earth Observation • GIS • SAR
        </p>
      </div>
    </div>
  );
}
import { ArrowRight, CheckCircle } from "lucide-react";
import Button from "../ui/Button";

const features = [
  "Earth Observation",
  "GIS & Spatial Analysis",
  "Climate Intelligence",
  "Scientific Data Management",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
      {/* Background glow */}
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-400">
            THAVHANA SPATIAL
          </p>

          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            Turning
            <span className="block text-emerald-400">
              Geospatial Data
            </span>
            into Strategic Decisions
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-300">
            Delivering advanced GIS, Earth Observation,
            environmental intelligence and scientific consulting
            to organisations worldwide.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Button href="/contact">
              Book Consultation
            </Button>

            <Button href="/services" variant="secondary">
              Our Services
            </Button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3"
              >
                <CheckCircle
                  className="text-emerald-400"
                  size={22}
                />

                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center">
          <div className="rounded-3xl border border-white/10 bg-white/10 p-10 backdrop-blur-xl shadow-2xl">
            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-3xl font-bold text-emerald-400">
                  GIS
                </h3>

                <p className="mt-2 text-slate-300">
                  Spatial Analysis
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-3xl font-bold text-emerald-400">
                  EO
                </h3>

                <p className="mt-2 text-slate-300">
                  Satellite Data
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-3xl font-bold text-emerald-400">
                  FAIR
                </h3>

                <p className="mt-2 text-slate-300">
                  Scientific Data
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-6">
                <h3 className="text-3xl font-bold text-emerald-400">
                  ESG
                </h3>

                <p className="mt-2 text-slate-300">
                  Sustainability
                </p>
              </div>

            </div>

            <div className="mt-8 flex items-center gap-3 rounded-xl bg-emerald-600 p-5">

              <ArrowRight />

              <span className="font-semibold">
                Trusted scientific expertise for better decisions
              </span>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
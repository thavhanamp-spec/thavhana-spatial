import Button from "../ui/Button";
import HeroImage from "./HeroImage";

import { company } from "@/lib/data/company";
import { expertise } from "@/lib/data/company";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900">

      <div className="absolute inset-0 opacity-10">

        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-20 px-6 py-20 lg:grid-cols-2">

        <div>

          <p className="mb-5 uppercase tracking-[0.35em] text-emerald-400">

            {company.name}

          </p>

          <h1 className="text-5xl font-extrabold leading-tight text-white md:text-7xl">

            {company.tagline}

          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-300">

            {company.description}

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Button href="/contact">
              Book Consultation
            </Button>

            <Button
              href="/services"
              variant="secondary"
            >
              Explore Services
            </Button>

          </div>

          <div className="mt-12 flex flex-wrap gap-3">

            {expertise.map((item) => (

              <span
                key={item}
                className="rounded-full bg-white/10 px-4 py-2 text-sm text-white"
              >
                {item}
              </span>

            ))}

          </div>

        </div>

        <HeroImage />

      </div>

    </section>
  );
}
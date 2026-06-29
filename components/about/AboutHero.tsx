import { GraduationCap, Globe2, Trees, Satellite } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24">

        <p className="mb-4 uppercase tracking-[0.3em] text-emerald-400">
          About Thavhana Spatial
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
          Scientific expertise.
          <br />
          Practical geospatial solutions.
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
          Thavhana Spatial provides specialist consulting in GIS,
          Earth Observation, environmental intelligence and scientific
          data management. We help organisations transform complex
          geospatial information into evidence-based decisions.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl bg-slate-800 p-6">
            <GraduationCap className="mb-4 text-emerald-400" size={36}/>
            <h3 className="font-semibold">PhD Expertise</h3>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6">
            <Satellite className="mb-4 text-emerald-400" size={36}/>
            <h3 className="font-semibold">Earth Observation</h3>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6">
            <Trees className="mb-4 text-emerald-400" size={36}/>
            <h3 className="font-semibold">Environmental Science</h3>
          </div>

          <div className="rounded-2xl bg-slate-800 p-6">
            <Globe2 className="mb-4 text-emerald-400" size={36}/>
            <h3 className="font-semibold">International Consulting</h3>
          </div>

        </div>

      </div>
    </section>
  );
}
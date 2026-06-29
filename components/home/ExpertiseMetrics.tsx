import {
  GraduationCap,
  Satellite,
  Globe,
  Database,
} from "lucide-react";

const metrics = [
  {
    icon: GraduationCap,
    title: "PhD-qualified",
    description:
      "Advanced scientific expertise in geospatial and environmental research.",
  },
  {
    icon: Satellite,
    title: "Earth Observation",
    description:
      "Specialising in satellite imagery, SAR and remote sensing workflows.",
  },
  {
    icon: Globe,
    title: "International Consulting",
    description:
      "Supporting clients remotely across Europe, Africa and beyond.",
  },
  {
    icon: Database,
    title: "Scientific Coordination",
    description:
      "Research data management, FAIR principles and technical leadership.",
  },
];

export default function ExpertiseMetrics() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-2 hover:shadow-xl"
            >
              <Icon className="mb-5 h-10 w-10 text-emerald-600" />

              <h3 className="text-xl font-bold">
                {metric.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-7">
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
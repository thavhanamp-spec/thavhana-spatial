import Section from "@/components/ui/Section";

const stats = [
  {
    value: "10+",
    label: "Years Experience",
  },
  {
    value: "Global",
    label: "Remote Consulting",
  },
  {
    value: "GIS",
    label: "Spatial Intelligence",
  },
  {
    value: "EO",
    label: "Earth Observation",
  },
];

export default function Stats() {
  return (
    <Section background="slate">
      <div className="grid gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="text-5xl font-bold text-emerald-600">
              {stat.value}
            </div>

            <p className="mt-4 text-slate-600">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
const stats = [
  {
    value: "PhD",
    label: "Scientific Expertise",
  },
  {
    value: "10+",
    label: "Years of Combined Experience",
  },
  {
    value: "Global",
    label: "Remote Consulting",
  },
  {
    value: "GIS",
    label: "Earth Observation & Spatial Intelligence",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-4">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white p-10 text-center shadow-sm"
            >
              <h3 className="text-4xl font-bold text-emerald-700">
                {stat.value}
              </h3>

              <p className="mt-3 text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
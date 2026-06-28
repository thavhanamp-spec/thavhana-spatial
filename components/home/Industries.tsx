import SectionHeading from "../ui/SectionHeading";

const industries = [
  "Government",
  "Research Institutions",
  "Environmental NGOs",
  "Private Industry",
  "International Organisations",
  "Universities",
];

export default function Industries() {
  return (
    <section className="py-24 bg-white">

      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Who We Work With"
          title="Supporting Organisations That Make Critical Decisions"
          description="Our geospatial expertise supports evidence-based planning across environmental, scientific and commercial sectors."
        />

        <div className="grid gap-6 md:grid-cols-3">

          {industries.map((industry) => (

            <div
              key={industry}
              className="rounded-xl border border-slate-200 p-8 text-center transition hover:bg-emerald-700 hover:text-white"
            >
              <h3 className="text-xl font-semibold">
                {industry}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
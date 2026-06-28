import SectionHeading from "../ui/SectionHeading";

const reasons = [
  {
    title: "Scientific Credibility",
    text: "PhD-level expertise backed by international research experience.",
  },
  {
    title: "Practical Solutions",
    text: "Actionable insights that support policy, planning and decision-making.",
  },
  {
    title: "Modern Technology",
    text: "Advanced GIS, Earth Observation and spatial data science workflows.",
  },
  {
    title: "Global Collaboration",
    text: "Remote consulting for organisations anywhere in the world.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trusted Scientific Expertise"
          description="We combine academic excellence with practical consulting to help clients solve complex environmental and spatial challenges."
        />

        <div className="grid gap-8 md:grid-cols-2">

          {reasons.map((reason) => (

            <div
              key={reason.title}
              className="rounded-2xl bg-white p-10 shadow-sm"
            >
              <h3 className="text-2xl font-bold text-slate-900">
                {reason.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {reason.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
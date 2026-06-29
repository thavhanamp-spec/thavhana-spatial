import SectionHeading from "../ui/SectionHeading";
import { services } from "@/lib/data/services";

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="Expert Geospatial Consulting"
          description="Supporting governments, NGOs, researchers and industry with advanced geospatial solutions."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-600 hover:shadow-2xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-emerald-100 p-4 transition group-hover:bg-emerald-700">
                  <Icon
                    className="h-8 w-8 text-emerald-700 group-hover:text-white"
                    strokeWidth={2}
                  />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="leading-8 text-slate-600">
                  {service.short}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
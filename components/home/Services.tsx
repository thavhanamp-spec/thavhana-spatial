import SectionHeading from "../ui/SectionHeading";
import {
  Globe,
  Satellite,
  Trees,
  Database,
  FileText,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    title: "Geospatial Analysis",
    description:
      "Spatial analysis, GIS modelling, suitability mapping and decision support.",
    icon: Globe,
  },
  {
    title: "Earth Observation",
    description:
      "Satellite imagery analysis, land cover classification and forest monitoring.",
    icon: Satellite,
  },
  {
    title: "Environmental Intelligence",
    description:
      "Climate adaptation, biodiversity assessments and ecosystem monitoring.",
    icon: Trees,
  },
  {
    title: "Scientific Data",
    description:
      "Research data management, FAIR principles and metadata standards.",
    icon: Database,
  },
  {
    title: "Research & Writing",
    description:
      "Scientific publications, technical reports and grant proposals.",
    icon: FileText,
  },
  {
    title: "Training & Advisory",
    description:
      "Capacity building, GIS training and technical workshops.",
    icon: GraduationCap,
  },
];

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Services"
          title="How We Can Help"
          description="Helping organisations transform complex spatial and environmental data into practical, evidence-based decisions."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 inline-flex rounded-xl bg-emerald-100 p-4">
                <service.icon
                 className="h-8 w-8 text-emerald-700"
                 strokeWidth={2}
                />
              </div>

              <h3 className="mb-4 text-2xl font-bold text-slate-900">
                {service.title}
              </h3>

              <p className="leading-8 text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import SectionHeading from "../ui/SectionHeading";
import { publications } from "@/lib/data/publications";

export default function PublicationsPreview() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Research"
          title="Selected Publications"
          description="A selection of research outputs demonstrating expertise in Earth Observation, GIS and environmental intelligence."
        />

        <div className="space-y-6">

          {publications.map((publication) => (

            <div
              key={publication.title}
              className="rounded-2xl border border-slate-200 p-8 hover:shadow-lg transition"
            >

              <h3 className="text-xl font-bold">

                {publication.title}

              </h3>

              <p className="mt-2 text-slate-600">

                {publication.journal}

                {" • "}

                {publication.year}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
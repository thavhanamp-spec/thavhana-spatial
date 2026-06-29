import SectionHeading from "../ui/SectionHeading";
import WorldMap from "./WorldMap";

export default function GlobalReach() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Global Reach"
          title="Supporting Clients Across Continents"
          description="Based in Germany, with South African roots and experience collaborating internationally, Thavhana Spatial delivers remote geospatial consulting to organisations around the world."
        />

        <WorldMap />

      </div>
    </section>
  );
}
import SectionHeading from "../ui/SectionHeading";
import WorldMap from "./WorldMap";

export default function GlobalReach() {
  return (
    <section className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <SectionHeading
          eyebrow="Global Reach"
          title="International Expertise, Delivered Remotely"
          description="Based in Germany with South African roots, Thavhana Spatial supports organisations across Europe, Africa and beyond through remote Earth Observation, GIS and environmental intelligence consulting."
        />

        <WorldMap />

      </div>
    </section>
  );
}
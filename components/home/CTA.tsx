import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="bg-emerald-700 py-24">
      <div className="mx-auto max-w-4xl px-6 text-center text-white">
        <h2 className="text-5xl font-bold">
          Ready to transform your spatial data into better decisions?
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-emerald-100">
          Whether you're a government agency, research institution,
          NGO or private organisation, we can help you unlock the value
          of your geospatial information.
        </p>

        <div className="mt-12">
          <Button href="/contact">
            Book a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
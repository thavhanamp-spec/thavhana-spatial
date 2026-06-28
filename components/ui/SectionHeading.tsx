interface Props {
  eyebrow: string;
  title: string;
  description: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: Props) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <p className="mb-3 font-semibold uppercase tracking-[0.25em] text-emerald-700">
        {eyebrow}
      </p>

      <h2 className="text-4xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600">
        {description}
      </p>
    </div>
  );
}
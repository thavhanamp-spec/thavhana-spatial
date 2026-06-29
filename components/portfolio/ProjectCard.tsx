interface Props {
  title: string;
  category: string;
  description: string;
  technologies: string[];
}

export default function ProjectCard({
  title,
  category,
  description,
  technologies,
}: Props) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
        {category}
      </span>

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-8 text-slate-600">
        {description}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {technologies.map((tech) => (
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
}
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { projects } from "@/lib/data/projects";

export default function Portfolio() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Selected Expertise"
          title="Representative Projects"
          description="Examples of the types of geospatial and environmental projects Thavhana Spatial supports."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              category={project.category}
              description={project.description}
              technologies={project.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
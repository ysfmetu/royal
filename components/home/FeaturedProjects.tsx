import SectionHeader from "@/components/ui/SectionHeader";
import ProjectCard from "@/components/ui/ProjectCard";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projeler"
      className="bg-white py-16 md:py-24"
      aria-labelledby="projeler-baslik"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Öne Çıkan Projeler"
          title="Peyzaj Proje Sunumları"
          description="Farklı alan ve ihtiyaçlara yönelik peyzaj yaklaşımımızdan örnek sunumlar."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/projeler"
            id="all-projects-btn"
            className="inline-flex min-h-[46px] items-center justify-center rounded border-2 border-forest px-7 py-2.5 text-sm font-semibold text-forest transition-all duration-200 hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            Tüm Projeleri Gör
          </Link>
        </div>
      </div>
    </section>
  );
}

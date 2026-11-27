import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { MotionReveal } from "@/components/MotionReveal";

export function HomeProjects() {
  const featuredProjects = projectsData.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionTitle
              badge="Portfolio & Réalisations"
              title="Projets récents"
              subtitle="Découvrez les solutions concrètes développées pour répondre à des problématiques terrain vérifiées."
              className="mb-0"
            />

            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group"
            >
              <span>Voir l&apos;ensemble des {projectsData.length} projets</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <MotionReveal key={project.id} delay={index * 0.12}>
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: "Réalisations & Projets",
  description: `Découvrez les 6 projets phares conçus et développés par ${profileData.fullName} : plateformes de gestion, e-commerce et applications collaboratives.`,
};

export default function RealisationsPage() {
  const completedProjects = projectsData.filter((p) => p.status === "Terminé");
  const inProgressProjects = projectsData.filter((p) => p.status === "En cours");

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Portfolio & Réalisations"
          title="Mes Projets & Solutions Numériques"
          subtitle="Explorez l'ensemble des plateformes conçues pour résoudre des défis concrets dans le commerce, l'éducation, le transport et les services."
        />

        {/* Compteurs de synthèse */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-surface-card border border-border-subtle">
            <span className="text-3xl font-extrabold text-electric">
              {projectsData.length}
            </span>
            <p className="text-sm text-content-secondary mt-1">
              Projets répertoriés
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-border-subtle">
            <span className="text-3xl font-extrabold text-emerald-500">
              {completedProjects.length}
            </span>
            <p className="text-sm text-content-secondary mt-1">
              Solutions terminées & opérationnelles
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-surface-card border border-border-subtle">
            <span className="text-3xl font-extrabold text-amber-500">
              {inProgressProjects.length}
            </span>
            <p className="text-sm text-content-secondary mt-1">
              Projets actuellement en cours de développement
            </p>
          </div>
        </div>

        {/* Grille des projets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}


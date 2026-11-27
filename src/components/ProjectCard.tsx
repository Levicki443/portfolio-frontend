import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

/**
 * Carte de présentation d'un projet conforme au Cahier des charges.
 * Affiche le statut, la description, les fonctionnalités clés et les technologies.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const isFinished = project.status === "Terminé";

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border-subtle bg-surface-card p-6 shadow-sm hover:border-electric/60 hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
      {/* En-tête de la carte : Badge statut */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            isFinished
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
          }`}
        >
          {isFinished ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <Clock className="w-3.5 h-3.5" />
          )}
          <span>{project.status}</span>
        </span>

        {project.completionDate && (
          <span className="text-xs text-content-muted">
            {project.completionDate}
          </span>
        )}
      </div>

      {/* Titre & Slogan */}
      <h3 className="text-xl font-bold text-content-primary group-hover:text-electric transition-colors">
        {project.title}
      </h3>
      <p className="text-xs font-medium text-electric mt-1">
        {project.tagline}
      </p>

      {/* Description courte */}
      <p className="text-sm text-content-secondary mt-3 line-clamp-3 leading-relaxed">
        {project.description}
      </p>

      {/* Fonctionnalités phares (3 max sur la carte) */}
      <div className="my-5 pt-4 border-t border-border-subtle flex-1">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-content-muted mb-2">
          Fonctionnalités clés
        </h4>
        <ul className="space-y-1.5 text-xs text-content-secondary">
          {project.features.slice(0, 3).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-electric mt-1.5 shrink-0" />
              <span className="line-clamp-1">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action : Voir le détail du projet */}
      <div className="pt-2">
        <Link
          href={`/realisations/${project.slug}`}
          prefetch={true}
          className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-surface-tertiary hover:bg-electric text-content-primary hover:text-white transition-all duration-150 active:scale-[0.98] group/link"
        >
          <span>Consulter la fiche détaillée</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}


import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

/**
 * Carte de présentation d'un projet conforme au Cahier des charges.
 * Affiche l'aperçu visuel, le statut, la description et les fonctionnalités clés.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const isFinished = project.status === "Terminé";

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border-subtle bg-surface-card overflow-hidden shadow-sm hover:border-electric/60 hover:shadow-glow hover:-translate-y-1 transition-all duration-200">
      {/* Aperçu visuel 16:9 */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-night border-b border-border-subtle">
        <Image
          src={project.coverImage}
          alt={`Aperçu du projet ${project.title}`}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
              isFinished
                ? "bg-night/85 text-emerald-400 border border-emerald-500/40"
                : "bg-night/85 text-amber-400 border border-amber-500/40"
            }`}
          >
            {isFinished ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Clock className="w-3.5 h-3.5" />
            )}
            <span>{project.status}</span>
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        {project.completionDate && (
          <span className="text-xs text-content-muted mb-1">
            {project.completionDate}
          </span>
        )}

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
    </div>
  );
}


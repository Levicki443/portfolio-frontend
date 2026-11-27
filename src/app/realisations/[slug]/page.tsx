import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Layers,
  Target,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { profileData } from "@/data/profile";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) {
    return { title: "Projet introuvable" };
  }

  return {
    title: `${project.title} - Réalisation`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projectsData.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const isFinished = project.status === "Terminé";

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Lien retour */}
        <div>
          <Link
            href="/realisations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-content-secondary hover:text-electric transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l&apos;ensemble des réalisations</span>
          </Link>
        </div>

        {/* En-tête du projet */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                isFinished
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
              }`}
            >
              {isFinished ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <Clock className="w-4 h-4" />
              )}
              <span>État d&apos;avancement : {project.status}</span>
            </span>

            {project.completionDate && (
              <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-surface-tertiary text-content-muted border border-border-subtle">
                Date : {project.completionDate}
              </span>
            )}

            {project.role && (
              <span className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-electric-soft text-electric border border-border-highlight">
                Rôle : {project.role}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-content-primary tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-electric">
            {project.tagline}
          </p>
        </div>

        {/* 1. Présentation générale */}
        <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border-subtle space-y-3">
          <h2 className="text-xl font-bold text-content-primary flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-electric" />
            <span>Présentation générale</span>
          </h2>
          <p className="text-base text-content-secondary leading-relaxed">
            {project.description}
          </p>
        </section>

        {/* 2. Problématique & 3. Objectifs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border-subtle space-y-3">
            <h2 className="text-lg font-bold text-content-primary flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <span>Problématique résolue</span>
            </h2>
            <p className="text-sm text-content-secondary leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border-subtle space-y-3">
            <h2 className="text-lg font-bold text-content-primary flex items-center gap-2">
              <Target className="w-5 h-5 text-electric" />
              <span>Objectifs du projet</span>
            </h2>
            <ul className="space-y-2 text-sm text-content-secondary">
              {project.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric mt-2 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 4. Fonctionnalités principales */}
        <section className="p-6 sm:p-8 rounded-2xl bg-surface-card border border-border-subtle space-y-4">
          <h2 className="text-xl font-bold text-content-primary flex items-center gap-2">
            <Layers className="w-5 h-5 text-electric" />
            <span>Fonctionnalités principales</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-surface-secondary border border-border-subtle flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                <span className="text-sm text-content-primary font-medium">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Note de conformité V1 (Aucun lien démo comme exigé) */}
        <div className="p-4 rounded-xl bg-surface-secondary text-xs text-content-muted border border-border-subtle text-center">
          Note : Conformément à la première version du portfolio, aucun lien de démonstration externe n&apos;est publié en libre accès.
        </div>
      </div>
    </div>
  );
}


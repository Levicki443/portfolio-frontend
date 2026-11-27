import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-electric-soft border border-border-highlight text-electric flex items-center justify-center mx-auto shadow-glow">
          <HelpCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-sm font-semibold tracking-widest text-electric uppercase">
            Erreur 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-content-primary">
            Page introuvable
          </h1>
          <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
            La page que vous recherchez n&apos;existe pas, a été déplacée ou son URL est incorrecte.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow transition-all duration-200"
          >
            <Home className="w-4 h-4" />
            <span>Retour à l&apos;accueil</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold bg-surface-card border border-border-subtle hover:border-electric text-content-primary transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Me contacter</span>
          </Link>
        </div>
      </div>
    </div>
  );
}


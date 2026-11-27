"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";

interface WhatsAppButtonProps {
  className?: string;
  customMessage?: string;
}

/**
 * Bouton WhatsApp flottant disponible sur l'ensemble des pages.
 * Conforme au Cahier des charges v1.0.
 */
export function WhatsAppButton({
  className = "",
  customMessage,
}: WhatsAppButtonProps) {
  const message = customMessage || profileData.contact.whatsappDefaultMessage;
  const whatsappUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    message
  );

  return (
    <aside
      aria-label="Discussion directe WhatsApp"
      className={`fixed bottom-6 right-6 z-50 ${className}`}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter OUATTARA ALI directement sur WhatsApp"
        className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-electric hover:bg-electric-hover text-white shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-electric/40"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>

        <MessageCircle className="w-5 h-5 text-white" />

        <span className="text-xs font-bold tracking-wide hidden sm:inline-block">
          Discuter sur WhatsApp
        </span>
      </a>
    </aside>
  );
}


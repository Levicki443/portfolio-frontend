import React from "react";
import {
  Globe,
  ShoppingBag,
  Code,
  Building,
  Cpu,
  Smartphone,
  ArrowUpRight,
  CheckCircle,
} from "lucide-react";
import { Service } from "@/types";
import { profileData } from "@/data/profile";
import { buildWhatsAppLink } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
}

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Code,
  Building,
  Cpu,
  Smartphone,
};

export function ServiceCard({ service }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.iconName] || Code;
  const whatsappUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    service.whatsappMessage
  );

  return (
    <div className="flex flex-col rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 hover:border-electric/60 hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
      {/* Icône du service */}
      <div className="w-12 h-12 rounded-xl bg-electric-soft text-electric border border-border-highlight flex items-center justify-center mb-6">
        <IconComponent className="w-6 h-6" />
      </div>

      {/* Titre et description */}
      <h3 className="text-xl font-bold text-content-primary mb-3">
        {service.title}
      </h3>
      <p className="text-sm text-content-secondary leading-relaxed mb-6">
        {service.detailedDescription}
      </p>

      {/* Besoins auxquels ce service répond */}
      <div className="mb-6 pt-5 border-t border-border-subtle">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-content-muted mb-3">
          Besoins auxquels ce service répond
        </h4>
        <ul className="space-y-2 text-xs text-content-secondary">
          {service.needsSolved.map((need, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-electric shrink-0 mt-0.5" />
              <span>{need}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bouton de contact WhatsApp adapté au service */}
      <div className="mt-auto pt-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold bg-electric hover:bg-electric-hover text-white shadow-glow transition-all duration-200 group"
        >
          <span>Discuter de ce service sur WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}


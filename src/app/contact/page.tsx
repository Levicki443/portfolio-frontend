import React from "react";
import type { Metadata } from "next";
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Clock,
  Sparkles,
  Phone,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { servicesData } from "@/data/services";
import { buildWhatsAppLink } from "@/lib/utils";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez directement ${profileData.fullName} par WhatsApp ou e-mail pour vos projets web et digitaux à Abidjan et à l'international.`,
};

export default function ContactPage() {
  const generalWhatsAppUrl = buildWhatsAppLink(
    profileData.contact.whatsappNumber,
    profileData.contact.whatsappDefaultMessage
  );

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <SectionTitle
          badge="Coordonnées & Échange"
          title="Prendre Contact"
          subtitle="Un projet, une question ou une opportunité de collaboration ? Contactez-moi directement via WhatsApp ou e-mail."
        />

        {/* Canaux de contact principaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Canal WhatsApp direct */}
          <div className="p-8 rounded-3xl bg-surface-card border border-border-highlight shadow-glow flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Canal Recommandé (Réponse Rapide)
                </span>
                <h3 className="text-2xl font-bold text-content-primary mt-1">
                  Discussion WhatsApp
                </h3>
              </div>
              <p className="text-sm text-content-secondary leading-relaxed">
                Le moyen le plus direct et efficace pour poser vos questions, échanger sur vos besoins et démarrer une collaboration sans délai.
              </p>
              <div className="pt-2 text-sm font-semibold text-content-primary flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>{profileData.contact.phone}</span>
              </div>
            </div>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl text-base font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Ouvrir WhatsApp avec message prérempli</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Canal E-mail */}
          <div className="p-8 rounded-3xl bg-surface-card border border-border-subtle flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric border border-border-highlight flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-electric">
                  Courrier Électronique
                </span>
                <h3 className="text-2xl font-bold text-content-primary mt-1">
                  Messagerie E-mail
                </h3>
              </div>
              <p className="text-sm text-content-secondary leading-relaxed">
                Idéal pour les demandes formelles, l&apos;envoi de cahiers des charges ou les partenariats structurés.
              </p>
              <div className="pt-2 text-sm font-semibold text-content-primary flex items-center gap-2">
                <Mail className="w-4 h-4 text-electric" />
                <span className="break-all">{profileData.contact.email}</span>
              </div>
            </div>

            <a
              href={`mailto:${profileData.contact.email}`}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl text-base font-semibold bg-surface-tertiary hover:bg-electric text-content-primary hover:text-white border border-border-subtle transition-all duration-200"
            >
              <Mail className="w-5 h-5" />
              <span>Envoyer un e-mail</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Localisation & Disponibilité */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface-secondary border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-electric-soft text-electric flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-content-primary text-base">
                Localisation géographique
              </h4>
              <p className="text-sm text-content-secondary">
                {profileData.location.city}, {profileData.location.country} • Ouvert aux projets locaux et internationaux
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-surface-card border border-border-subtle text-content-secondary">
            <Clock className="w-4 h-4 text-electric" />
            <span>Fuseau horaire : GMT (Abidjan)</span>
          </div>
        </div>

        {/* Contact rapide par type de service (Exigence CDC) */}
        <div className="space-y-6 pt-4">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-content-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-electric" />
              <span>Contacts adaptés aux différents services</span>
            </h3>
            <p className="text-xs sm:text-sm text-content-secondary">
              Sélectionnez votre besoin pour lancer directement WhatsApp avec le message contextuel correspondant :
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {servicesData.map((service) => {
              const url = buildWhatsAppLink(
                profileData.contact.whatsappNumber,
                service.whatsappMessage
              );

              return (
                <a
                  key={service.id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-surface-card border border-border-subtle hover:border-electric/70 hover:shadow-sm transition-all duration-200 flex items-center justify-between group"
                >
                  <span className="text-xs font-semibold text-content-primary group-hover:text-electric transition-colors line-clamp-1">
                    {service.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-electric opacity-70 group-hover:opacity-100 transition-opacity shrink-0 ml-2" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}


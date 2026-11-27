import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionTitle } from "@/components/SectionTitle";
import { MotionReveal } from "@/components/MotionReveal";

export function HomeServices() {
  const featuredServices = servicesData.slice(0, 3);

  return (
    <section className="py-16 sm:py-24 border-t border-border-subtle bg-surface-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionTitle
              badge="Expertise & Solutions"
              title="Services proposés"
              subtitle="Des prestations techniques complètes et adaptées aux besoins réels des commerces, écoles et entrepreneurs."
              className="mb-0"
            />

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-electric-hover group"
            >
              <span>Explorer tous les services ({servicesData.length})</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service, index) => (
            <MotionReveal key={service.id} delay={index * 0.12}>
              <ServiceCard service={service} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

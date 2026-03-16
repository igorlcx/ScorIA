"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Calendar, ListOrdered } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { stagger, fadeUp } from "@/lib/animations";
import type { LucideIcon } from "lucide-react";

interface Step {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  delay: number;
}

const steps: Step[] = [
  {
    number: "①",
    icon: Upload,
    title: "Importez votre historique",
    description:
      "Uploadez votre CSV d'appels. 2 minutes, pas de configuration. Notre modèle comprend automatiquement vos données.",
    delay: 0,
  },
  {
    number: "②",
    icon: Calendar,
    title: "Choisissez un créneau",
    description:
      "Sélectionnez le jour et l'heure de la mission à pourvoir. ScorIA adapte les scores en temps réel.",
    delay: 0.15,
  },
  {
    number: "③",
    icon: ListOrdered,
    title: "Appelez les bonnes personnes",
    description:
      "La liste triée s'affiche. Les profils avec le plus haut score de disponibilité apparaissent en premier.",
    delay: 0.3,
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="how-it-works" background="subtle">
      <div ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Comment ça marche</h2>
          <p className="lead max-w-xl mx-auto">
            Trois étapes. Deux minutes. Des résultats immédiats.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.number} variants={fadeUp}>
                <Card className="h-full flex flex-col gap-6">
                  {/* Number circle */}
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] flex items-center justify-center text-xl font-black">
                    {step.number}
                  </div>
                  {/* Icon */}
                  <Icon size={32} className="text-[var(--color-accent)]" />
                  {/* Text */}
                  <div>
                    <h3 className="mb-2">{step.title}</h3>
                    <p className="text-[var(--color-text-secondary)] text-[15px] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

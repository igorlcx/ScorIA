"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { stagger, fadeUp } from "@/lib/animations";

interface CTAProps {
  onCTAClick: () => void;
}

export function CTA({ onCTAClick }: CTAProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 bg-[var(--color-bg-subtle)]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center gap-6"
        >
          <motion.h2 variants={fadeUp} className="max-w-2xl">
            Prêt à gagner du temps&nbsp;?
          </motion.h2>
          <motion.p variants={fadeUp} className="lead max-w-lg">
            Rejoignez les agences qui ont déjà transformé leur façon de travailler.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Button size="lg" onClick={onCTAClick} aria-label="Démarrer l'essai gratuit de 30 jours">
              Démarrer l&apos;essai gratuit — 30 jours
            </Button>
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="text-sm text-[var(--color-text-tertiary)]"
          >
            Pas de carte bancaire. Configuration en 2 minutes.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

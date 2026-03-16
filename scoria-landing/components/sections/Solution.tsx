"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { stagger, fadeUp } from "@/lib/animations";

export function Solution() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="solution" background="white">
      <div ref={ref} className="text-center max-w-3xl mx-auto mb-16">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-6"
        >
          ScorIA change la donne.
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-[var(--color-text-secondary)] text-lg leading-relaxed"
        >
          Au lieu d&apos;appeler au hasard, appelez dans le bon ordre. Notre algorithme analyse
          l&apos;historique de chaque intérimaire — quand il décroche, quand il accepte, quel jour, quelle
          heure — et vous donne une liste triée par probabilité de dire &quot;oui&quot;.
        </motion.p>
      </div>

      {/* Before / After */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-3xl mx-auto"
      >
        {/* Before */}
        <motion.div
          variants={fadeUp}
          className="flex-1 w-full bg-[#FFF5F5] border border-[#FFCDD2] rounded-2xl p-8"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#C62828] mb-6 opacity-70">
            Avant ScorIA
          </p>
          <div className="flex flex-col gap-4">
            {[
              { label: "Appels passés", value: 12, suffix: " appels" },
              { label: "Temps perdu", value: 47, suffix: " minutes" },
              { label: "Missions pourvues", value: 1, suffix: " mission" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs text-[#C62828]/70 mb-0.5">{item.label}</p>
                <p className="text-2xl font-black text-[#C62828]">
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center shrink-0"
        >
          <div className="w-12 h-12 rounded-full bg-[var(--color-accent)] flex items-center justify-center shadow-[var(--shadow-md)]">
            <ArrowRight size={22} className="text-white" />
          </div>
        </motion.div>

        {/* After */}
        <motion.div
          variants={fadeUp}
          className="flex-1 w-full bg-[var(--color-success-light)] border border-[var(--color-success)]/30 rounded-2xl p-8"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-success)] mb-6">
            Avec ScorIA
          </p>
          <div className="flex flex-col gap-4">
            {[
              { label: "Appels passés", value: 3, suffix: " appels" },
              { label: "Temps utilisé", value: 8, suffix: " minutes" },
              { label: "Missions pourvues", value: 1, suffix: " mission" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs text-[var(--color-success)]/70 mb-0.5">{item.label}</p>
                <p className="text-2xl font-black text-[var(--color-success)]">
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { slideInLeft, slideInRight } from "@/lib/animations";

const callAttempts = [
  { name: "Jean-Pierre M.", status: "Messagerie", icon: "❌", delay: 0 },
  { name: "Sandra L.", status: "Pas disponible", icon: "❌", delay: 0.8 },
  { name: "Marc T.", status: "Refuse", icon: "❌", delay: 1.6 },
  { name: "Nadia B.", status: "Ne décroche pas", icon: "❌", delay: 2.4 },
  { name: "Sophie Martin", status: "Accepté !", icon: "✅", delay: 3.2 },
];

function CallAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [visible, setVisible] = useState<boolean[]>(new Array(callAttempts.length).fill(false));
  const [showTimer, setShowTimer] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    callAttempts.forEach((attempt, i) => {
      setTimeout(() => {
        setVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
        if (i === callAttempts.length - 1) {
          setTimeout(() => setShowTimer(true), 400);
        }
      }, attempt.delay * 1000);
    });
  }, [isInView]);

  return (
    <div ref={ref} className="flex flex-col gap-3">
      {callAttempts.map((attempt, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={visible[i] ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className={`flex items-center justify-between px-4 py-3 rounded-xl border ${
            attempt.icon === "✅"
              ? "bg-[var(--color-success-light)] border-[var(--color-success)]/30"
              : "bg-white border-[var(--color-border-subtle)]"
          } shadow-[var(--shadow-sm)]`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-bg-subtle)] flex items-center justify-center text-xs font-bold text-[var(--color-text-secondary)]">
              {attempt.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <span className="font-medium text-[var(--color-text-primary)] text-sm">{attempt.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-sm ${attempt.icon === "✅" ? "text-[var(--color-success)] font-semibold" : "text-[var(--color-text-secondary)]"}`}>
              {attempt.status}
            </span>
            <span>{attempt.icon}</span>
          </div>
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        animate={showTimer ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-2 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#FFF3CD] border border-[#FFEAA7]"
      >
        <span className="text-lg">⏱</span>
        <span className="font-bold text-[#856404]">47 minutes écoulées</span>
      </motion.div>
    </div>
  );
}

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="problem" background="subtle">
      <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="mb-6">Chaque jour, le même scénario.</h2>
          <div className="flex flex-col gap-4 text-[var(--color-text-secondary)]">
            <p>
              Votre téléphone sonne. Un client a besoin d&apos;un remplacement pour demain 7h. Vous ouvrez
              votre fichier Excel, vous commencez à appeler. Premier contact : messagerie. Deuxième : pas
              disponible. Troisième : refuse. Quatrième : ne décroche pas.
            </p>
            <p>
              45 minutes plus tard, vous avez passé 12 appels pour trouver 1 personne. Et pendant ce
              temps, 2 autres missions urgentes sont arrivées.
            </p>
            <p className="font-semibold text-[var(--color-text-primary)]">
              Ce n&apos;est pas un problème de volonté. C&apos;est un problème de méthode.
            </p>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <CallAnimation />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

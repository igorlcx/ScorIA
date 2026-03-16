"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { fadeUp, stagger } from "@/lib/animations";

interface HeroProps {
  onCTAClick: () => void;
}

const MockDashboard = () => (
  <div
    className="relative w-full max-w-lg mx-auto"
    style={{
      transform: "perspective(1000px) rotateY(-5deg) rotateX(5deg)",
      transformStyle: "preserve-3d",
    }}
  >
    <div className="bg-white rounded-2xl shadow-[var(--shadow-xl)] border border-[var(--color-border-subtle)] overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[var(--color-bg-subtle)] border-b border-[var(--color-border-subtle)]">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <div className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-2 text-xs text-[var(--color-text-tertiary)] font-medium">
          ScorIA — Dashboard
        </span>
      </div>
      {/* Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-[var(--color-text-tertiary)] font-medium">CRÉNEAU SÉLECTIONNÉ</p>
            <p className="text-sm font-bold text-[var(--color-text-primary)]">Mardi — 14h00</p>
          </div>
          <div className="px-3 py-1 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] text-xs font-semibold">
            10 agents
          </div>
        </div>
        {[
          { name: "Sophie Martin", score: 94, color: "var(--color-score-high)" },
          { name: "Karim Benali", score: 87, color: "var(--color-score-high)" },
          { name: "Ahmed Diallo", score: 84, color: "var(--color-score-high)" },
          { name: "Lucie Garnier", score: 79, color: "var(--color-score-mid)" },
        ].map((agent, i) => (
          <div key={i} className="flex items-center gap-3 py-2.5 border-b border-[var(--color-border-subtle)] last:border-0">
            <span className="text-xs text-[var(--color-text-tertiary)] font-bold w-4">#{i + 1}</span>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
              style={{ backgroundColor: agent.color }}
            >
              {agent.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <span className="text-xs font-semibold text-[var(--color-text-primary)] flex-1 truncate">
              {agent.name}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-12 h-1.5 rounded-full bg-[var(--color-border-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${agent.score}%`, backgroundColor: agent.color }}
                />
              </div>
              <span className="text-xs font-bold" style={{ color: agent.color }}>
                {agent.score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* Gradient edges */}
    <div className="absolute inset-0 rounded-2xl pointer-events-none"
      style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)" }} />
  </div>
);

export function Hero({ onCTAClick }: HeroProps) {
  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,113,227,0.08) 0%, transparent 70%)",
        }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
      >
        {/* Badge */}
        <motion.div variants={fadeUp}>
          <Badge variant="accent" className="mb-8">
            <Sparkles size={14} />
            Nouveau — 30 jours d&apos;essai gratuit
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1 variants={fadeUp} className="mb-6 text-balance">
          Chaque minute au téléphone{" "}
          <span
            style={{
              background: "linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-accent) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            est une mission perdue.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p variants={fadeUp} className="lead mb-10 max-w-2xl">
          ScorIA analyse votre historique d&apos;appels et vous dit exactement qui appeler en premier.
          Résultat : vos missions urgentes sont pourvues{" "}
          <strong className="text-[var(--color-text-primary)]">3× plus vite.</strong>
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mb-16">
          <Button onClick={onCTAClick} size="lg" aria-label="Démarrer l'essai gratuit de 30 jours">
            Essai gratuit — 30 jours
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={scrollToDemo}
            aria-label="Voir la démo interactive"
          >
            Voir la démo <ArrowDown size={16} />
          </Button>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div variants={fadeUp} className="w-full mb-16">
          <MockDashboard />
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={stagger}
          className="grid grid-cols-3 gap-8 w-full max-w-lg"
        >
          {[
            {
              counter: <AnimatedCounter target={0} prefix="2h → " suffix="" formatFn={() => "20 min"} className="text-2xl md:text-3xl font-black text-[var(--color-text-primary)]" />,
              label: "Temps de recherche",
            },
            {
              counter: <AnimatedCounter target={34} prefix="+" suffix="%" className="text-2xl md:text-3xl font-black text-[var(--color-text-primary)]" />,
              label: "Missions pourvues",
            },
            {
              counter: <AnimatedCounter target={150} suffix="+" className="text-2xl md:text-3xl font-black text-[var(--color-text-primary)]" />,
              label: "Agences clientes",
            },
          ].map((stat, i) => (
            <motion.div key={i} variants={fadeUp} className="flex flex-col items-center gap-1">
              {stat.counter}
              <p className="text-xs md:text-sm text-[var(--color-text-secondary)] text-center">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

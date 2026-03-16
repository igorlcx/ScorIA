"use client";

import { useState, useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Clock, CheckCircle, TrendingUp } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Slider } from "@/components/ui/Slider";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { calculateROI } from "@/lib/roi";
import { formatCurrency } from "@/lib/utils";
import { fadeUp, slideInLeft, slideInRight } from "@/lib/animations";

interface ROICalculatorProps {
  onCTAClick: () => void;
}

export function ROICalculator({ onCTAClick }: ROICalculatorProps) {
  const [agents, setAgents] = useState(120);
  const [missionsPerWeek, setMissionsPerWeek] = useState(15);
  const [nonFilledRate, setNonFilledRate] = useState(20);
  const [avgSearchTime, setAvgSearchTime] = useState(45);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const roi = useMemo(
    () =>
      calculateROI({
        agents,
        missionsPerWeek,
        nonFilledRate: nonFilledRate / 100,
        avgSearchTime,
      }),
    [agents, missionsPerWeek, nonFilledRate, avgSearchTime]
  );

  return (
    <SectionWrapper id="roi" background="white">
      <div ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Combien ScorIA vous fait économiser&nbsp;?</h2>
          <p className="lead max-w-xl mx-auto">
            Entrez vos chiffres. Le calcul est instantané.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Sliders */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col gap-8"
          >
            <Slider
              label="Intérimaires actifs"
              value={agents}
              min={10}
              max={500}
              step={5}
              displayValue={String(agents)}
              onChange={setAgents}
            />
            <Slider
              label="Missions urgentes / semaine"
              value={missionsPerWeek}
              min={1}
              max={50}
              displayValue={String(missionsPerWeek)}
              onChange={setMissionsPerWeek}
            />
            <Slider
              label="Taux de non-pourvoi"
              value={nonFilledRate}
              min={5}
              max={60}
              displayValue={`${nonFilledRate}%`}
              onChange={setNonFilledRate}
            />
            <Slider
              label="Temps moyen de recherche"
              value={avgSearchTime}
              min={15}
              max={120}
              step={5}
              displayValue={`${avgSearchTime} min`}
              onChange={setAvgSearchTime}
            />
          </motion.div>

          {/* Results */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="bg-[var(--color-bg-subtle)] rounded-2xl p-8 border border-[var(--color-border-subtle)]">
              {/* Main number */}
              <div className="mb-8 pb-8 border-b border-[var(--color-border)]">
                <p className="text-sm text-[var(--color-text-secondary)] font-medium mb-1">
                  Économies estimées
                </p>
                <p className="text-5xl font-black text-[var(--color-text-primary)] leading-none">
                  <AnimatedCounter
                    target={roi.moneySavedMonthly}
                    formatFn={formatCurrency}
                  />
                </p>
                <p className="text-[var(--color-text-secondary)] mt-1">économisés par mois</p>
              </div>

              {/* Stats */}
              <div className="flex flex-col gap-5 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-secondary)]">Temps récupéré</p>
                    <p className="font-bold text-[var(--color-text-primary)]">
                      <AnimatedCounter target={roi.timeSavedMonthly} suffix="h / mois" />
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--color-success-light)] flex items-center justify-center shrink-0">
                    <CheckCircle size={16} className="text-[var(--color-success)]" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-secondary)]">Missions sauvées</p>
                    <p className="font-bold text-[var(--color-text-primary)]">
                      <AnimatedCounter target={roi.missionsSavedMonthly} suffix=" / mois" />
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--color-accent-light)] flex items-center justify-center shrink-0">
                    <TrendingUp size={16} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="text-xs text-[var(--color-text-secondary)]">ROI vs abonnement</p>
                    <p className="font-bold text-[var(--color-text-primary)]">
                      <AnimatedCounter target={roi.roiMultiple} suffix="× le coût" />
                    </p>
                  </div>
                </div>
              </div>

              <Button onClick={onCTAClick} className="w-full" aria-label="Commencer l'essai gratuit">
                Commencer l&apos;essai gratuit →
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

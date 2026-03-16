"use client";

import { useState, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { TimeSlotPicker } from "@/components/demo/TimeSlotPicker";
import { AgentTable } from "@/components/demo/AgentTable";
import { ScoreChart } from "@/components/demo/ScoreChart";
import { fadeUp } from "@/lib/animations";
import { agents } from "@/data/agents";
import type { DayKey } from "@/data/agents";
import { rankAgentsForSlot, getAvgScoreByHour } from "@/lib/scoring";

export function DemoInteractive() {
  const [selectedDay, setSelectedDay] = useState<DayKey>("mardi");
  const [selectedHour, setSelectedHour] = useState(14);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const rankedAgents = useMemo(
    () => rankAgentsForSlot(agents, selectedDay, selectedHour),
    [selectedDay, selectedHour]
  );

  const chartData = useMemo(
    () => getAvgScoreByHour(agents, selectedDay),
    [selectedDay]
  );

  const topAgent = rankedAgents[0];

  return (
    <SectionWrapper id="demo" background="subtle">
      <div ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Testez par vous-même</h2>
          <p className="lead max-w-xl mx-auto">
            Changez le créneau et voyez la liste se re-trier instantanément.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-white rounded-2xl border border-[var(--color-border-subtle)] shadow-[var(--shadow-md)] overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)]">
            <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-4 flex items-center gap-2">
              <span>📅</span> Créneau demandé
            </p>
            <TimeSlotPicker
              selectedDay={selectedDay}
              selectedHour={selectedHour}
              onDayChange={setSelectedDay}
              onHourChange={setSelectedHour}
            />
          </div>

          {/* Table */}
          <div className="p-6">
            <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-4">
              Résultats triés par score de disponibilité
            </p>
            <AgentTable agents={rankedAgents} />
          </div>

          {/* Chart */}
          <div className="px-6 pb-4">
            <p className="text-sm font-semibold text-[var(--color-text-secondary)] mb-3">
              Score moyen par heure —{" "}
              <span className="capitalize">{selectedDay}</span>
            </p>
            <ScoreChart data={chartData} selectedHour={selectedHour} />
          </div>

          {/* Insight */}
          {topAgent && (
            <div className="mx-6 mb-6 flex gap-3 p-4 rounded-xl bg-[var(--color-accent-subtle)] border-l-4 border-[var(--color-accent)]">
              <Lightbulb size={18} className="text-[var(--color-accent)] mt-0.5 shrink-0" />
              <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                {topAgent.insight}
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

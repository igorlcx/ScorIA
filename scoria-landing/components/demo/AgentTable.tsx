"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import type { RankedAgent } from "@/lib/scoring";
import { getScoreColor, getInitials } from "@/lib/utils";

interface AgentTableProps {
  agents: RankedAgent[];
}

export function AgentTable({ agents }: AgentTableProps) {
  const displayAgents = agents.slice(0, 7);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-border-subtle)]">
      <div className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-0 bg-[var(--color-bg-subtle)] px-4 py-3">
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide w-8">#</span>
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide">Nom</span>
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide text-right pr-4 hidden sm:block">Décrochage</span>
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide text-right pr-4 hidden sm:block">Acceptation</span>
        <span className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide text-right">Score</span>
      </div>
      <AnimatePresence mode="popLayout">
        {displayAgents.map((agent, index) => {
          const color = getScoreColor(agent.currentScore);
          const initials = getInitials(agent.firstName, agent.lastName);
          return (
            <motion.div
              key={agent.id}
              layoutId={agent.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className="grid grid-cols-[auto_1fr_auto_auto_auto] gap-0 items-center px-4 py-3 border-t border-[var(--color-border-subtle)] bg-white hover:bg-[var(--color-bg-subtle)] transition-colors"
            >
              {/* Rank */}
              <div className="w-8 text-sm font-bold text-[var(--color-text-tertiary)]">
                #{index + 1}
              </div>
              {/* Name */}
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                  style={{ backgroundColor: color }}
                >
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-[var(--color-text-primary)] text-sm truncate">
                    {agent.firstName} {agent.lastName}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)] truncate">
                    {agent.skills.join(", ")}
                  </p>
                </div>
              </div>
              {/* Pickup rate */}
              <div className="text-sm font-medium text-[var(--color-text-secondary)] text-right pr-4 hidden sm:block">
                {Math.round(agent.globalPickupRate * 100)}%
              </div>
              {/* Accept rate */}
              <div className="text-sm font-medium text-[var(--color-text-secondary)] text-right pr-4 hidden sm:block">
                {Math.round(agent.globalAcceptRate * 100)}%
              </div>
              {/* Score */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 rounded-full bg-[var(--color-border-subtle)] overflow-hidden hidden md:block">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${agent.currentScore}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                  <span
                    className="text-sm font-bold w-10 text-right"
                    style={{ color }}
                  >
                    {agent.currentScore}
                  </span>
                </div>
                <button
                  className="p-2 rounded-full bg-[var(--color-accent-light)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-all duration-200"
                  aria-label={`Appeler ${agent.firstName} ${agent.lastName}`}
                  title="Appeler"
                >
                  <Phone size={14} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

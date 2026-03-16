import type { Agent, DayKey } from "@/data/agents";

export interface RankedAgent extends Agent {
  currentScore: number;
  insight: string;
}

export function getScoreForSlot(agent: Agent, day: string, hour: number): number {
  const dayKey = day as DayKey;
  const slot = agent.availability?.[dayKey]?.[hour];
  if (!slot) {
    const base = Math.round(agent.globalAcceptRate * agent.globalPickupRate * 100);
    return Math.max(0, Math.min(100, base));
  }
  return slot.score;
}

export function rankAgentsForSlot(agents: Agent[], day: string, hour: number): RankedAgent[] {
  return agents
    .map((agent) => ({
      ...agent,
      currentScore: getScoreForSlot(agent, day, hour),
      insight: generateInsight(agent, day, hour),
    }))
    .sort((a, b) => b.currentScore - a.currentScore);
}

export function generateInsight(agent: Agent, day: string, hour: number): string {
  const dayKey = day as DayKey;
  const slot = agent.availability?.[dayKey]?.[hour];
  if (!slot) {
    return `Données insuffisantes pour ${agent.firstName} sur ce créneau.`;
  }

  const period = hour < 12 ? "le matin" : hour < 14 ? "à midi" : "l'après-midi";
  const dayLabel = day.charAt(0).toUpperCase() + day.slice(1);

  if (slot.score >= 80) {
    return `${agent.firstName} ${agent.lastName} accepte ${Math.round(slot.acceptRate * 100)}% des missions le ${dayLabel.toLowerCase()} ${period}. Taux de décrochage : ${Math.round(slot.pickupRate * 100)}%.`;
  } else if (slot.score >= 50) {
    return `${agent.firstName} ${agent.lastName} est moyennement disponible le ${dayLabel.toLowerCase()} ${period}. Tentez votre chance.`;
  } else {
    return `${agent.firstName} ${agent.lastName} répond rarement le ${dayLabel.toLowerCase()} ${period}. Essayez un autre créneau.`;
  }
}

export function getAvgScoreByHour(agents: Agent[], day: string): { hour: number; avg: number }[] {
  const dayKey = day as DayKey;
  const hours = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  return hours.map((hour) => {
    const scores = agents.map((a) => getScoreForSlot(a, dayKey, hour));
    const avg = Math.round(scores.reduce((s, v) => s + v, 0) / scores.length);
    return { hour, avg };
  });
}

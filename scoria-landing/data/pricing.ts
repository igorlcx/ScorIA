export interface PricingPlan {
  name: string;
  price: number;
  period: string;
  agents: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

export const plans: PricingPlan[] = [
  {
    name: "Starter",
    price: 79,
    period: "mois",
    agents: "Jusqu'à 50 agents",
    description: "Pour les petites agences qui veulent tester l'approche data-driven.",
    features: [
      "Import CSV illimité",
      "Scoring temps réel",
      "Dashboard basique",
      "Support email",
      "1 utilisateur",
    ],
    cta: "Essai gratuit — 30 jours",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 179,
    period: "mois",
    agents: "51 à 200 agents",
    description: "Pour les agences en croissance qui veulent maximiser leur taux de placement.",
    features: [
      "Tout Starter +",
      "Dashboard ROI détaillé",
      "Support prioritaire",
      "Jusqu'à 5 utilisateurs",
      "Export PDF des rapports",
      "Historique 12 mois",
    ],
    cta: "Essai gratuit — 30 jours",
    highlighted: true,
    badge: "Populaire",
  },
  {
    name: "Scale",
    price: 349,
    period: "mois",
    agents: "201 à 500 agents",
    description: "Pour les réseaux et grandes agences avec des besoins avancés.",
    features: [
      "Tout Pro +",
      "API REST complète",
      "Connecteur ATS",
      "Utilisateurs illimités",
      "Account manager dédié",
      "SLA 99.9%",
    ],
    cta: "Contactez-nous",
    highlighted: false,
  },
];

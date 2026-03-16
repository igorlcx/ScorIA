export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  initials: string;
  color: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Stéphane Moreau",
    role: "Directeur d'agence",
    company: "Intérim Plus — Créteil",
    quote: "Avant ScorIA, je passais mes matinées au téléphone. Maintenant je sais exactement qui appeler en premier. Le mardi dernier, j'ai pourvu 3 missions urgentes en 25 minutes. Avant, ça m'aurait pris la matinée.",
    rating: 5,
    initials: "SM",
    color: "#0071E3",
  },
  {
    id: 2,
    name: "Caroline Dupuis",
    role: "Responsable exploitation",
    company: "Flex Emploi — Lyon",
    quote: "Ce qui m'a convaincue, c'est le calculateur de ROI sur le site. J'ai rentré nos chiffres, j'ai vu qu'on perdait plus de 8 000€ par mois en missions non pourvues. L'essai gratuit a confirmé les chiffres. On ne revient pas en arrière.",
    rating: 5,
    initials: "CD",
    color: "#28A745",
  },
  {
    id: 3,
    name: "Mehdi Khelifi",
    role: "Directeur régional",
    company: "ProStaff Intérim — Lille",
    quote: "J'étais sceptique sur l'idée qu'un algorithme puisse mieux connaître mes intérimaires que moi. Après 2 semaines de test, les chiffres parlent : +40% de missions pourvues en urgence. L'outil ne remplace pas mon instinct, il le complète.",
    rating: 5,
    initials: "MK",
    color: "#EA580C",
  },
];

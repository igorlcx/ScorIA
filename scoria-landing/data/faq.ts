export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "De quelles données ai-je besoin pour commencer ?",
    answer: "Un simple fichier CSV ou Excel avec votre historique d'appels : nom de l'intérimaire, date, heure, s'il a décroché, et s'il a accepté la mission. Nous fournissons un template prêt à remplir. La plupart de nos clients sont opérationnels en moins de 10 minutes.",
  },
  {
    question: "Combien de temps faut-il pour voir des résultats ?",
    answer: "Dès votre premier import, l'algorithme analyse vos données et génère les premiers scores. Plus vous avez d'historique (idéalement 2 à 3 mois), plus les prédictions sont fines. Mais même avec 4 semaines de données, les résultats sont déjà significatifs.",
  },
  {
    question: "Est-ce que ScorIA remplace mon logiciel de gestion actuel ?",
    answer: "Non, ScorIA est complémentaire. Il se branche sur votre outil existant via un simple export CSV. Vous gardez votre CRM, votre ATS, vos habitudes. ScorIA ajoute une couche d'intelligence sur vos données, il ne remplace rien.",
  },
  {
    question: "Mes données sont-elles en sécurité ?",
    answer: "Absolument. Vos données sont hébergées en France (serveurs certifiés), chiffrées au repos et en transit, et jamais partagées avec des tiers. Nous sommes conformes au RGPD et signons un accord de traitement des données (DPA) avec chaque client.",
  },
  {
    question: "Que se passe-t-il après les 30 jours d'essai ?",
    answer: "Si l'outil vous convient, vous choisissez le palier adapté à votre nombre d'intérimaires. Si vous ne souhaitez pas continuer, votre compte est simplement désactivé et vos données supprimées. Pas de frais cachés, pas d'engagement.",
  },
  {
    question: "Le scoring fonctionne-t-il vraiment mieux que mon intuition ?",
    answer: "Votre intuition est précieuse, et ScorIA ne la remplace pas. Ce qu'il fait, c'est traiter en 2 secondes ce que votre cerveau met 45 minutes à faire : croiser les disponibilités, les taux de réponse, les préférences horaires de 100+ intérimaires simultanément. En moyenne, nos utilisateurs constatent une amélioration de 30 à 40% du taux de missions pourvues en urgence.",
  },
  {
    question: "Puis-je tester avec un petit volume avant de m'engager ?",
    answer: "C'est exactement à ça que sert le palier Starter (jusqu'à 50 agents, 79€/mois). Vous pouvez commencer petit et monter en palier quand vous êtes convaincu. L'essai gratuit de 30 jours est disponible sur tous les paliers.",
  },
  {
    question: "Comment fonctionne le support ?",
    answer: "Tous les paliers incluent un support par email avec un temps de réponse sous 24h. Le palier Pro et Scale bénéficient d'un support prioritaire. Et pendant votre période d'essai, nous vous accompagnons personnellement pour l'import de vos premières données.",
  },
];

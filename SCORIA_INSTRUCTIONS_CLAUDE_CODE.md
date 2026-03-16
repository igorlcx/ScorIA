# SCORIA — Instructions de Développement du Site Vitrine

> **Destinataire** : Claude Code (ou tout agent de développement IA)
> **Objectif** : Construire un site vitrine de conversion complet, production-ready, pour ScorIA — outil SaaS de scoring prédictif de disponibilité pour agences d'intérim.
> **Stack imposée** : Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion
> **Thème visuel** : Ultra épuré, inspiration Apple. Blanc dominant, typographie soignée, animations subtiles.

---

## TABLE DES MATIÈRES

1. [Contexte Projet & Positionnement](#1-contexte-projet--positionnement)
2. [Architecture Technique](#2-architecture-technique)
3. [Design System](#3-design-system)
4. [Structure des Pages & Sections](#4-structure-des-pages--sections)
5. [Données Fictives Complètes](#5-données-fictives-complètes)
6. [Spécifications Fonctionnelles Détaillées](#6-spécifications-fonctionnelles-détaillées)
7. [Animations & Micro-interactions](#7-animations--micro-interactions)
8. [SEO, Performance & Accessibilité](#8-seo-performance--accessibilité)
9. [Fichiers à Générer](#9-fichiers-à-générer)
10. [Critères de Validation](#10-critères-de-validation)

---

## 1. Contexte Projet & Positionnement

### Le produit

ScorIA est un outil SaaS B2B qui aide les agences d'intérim à pourvoir leurs missions urgentes plus rapidement. L'outil analyse l'historique d'appels et de réponses des intérimaires, puis génère un **score de disponibilité de 0 à 100** pour chaque agent, contextualisé par créneau (jour + heure). L'opérateur voit instantanément qui appeler en priorité.

### Le message clé (ne jamais dévier)

**"Ne perdez plus 2h au téléphone pour un remplacement. Transformez vos listes de contacts en files d'attente intelligentes."**

Le site ne parle JAMAIS de :
- "IA révolutionnaire", "machine learning de pointe", "algorithme propriétaire"
- Jargon technique (Bayes, scoring bayésien, probabilités conditionnelles)
- Promesses vagues ("optimisez vos process", "boostez votre productivité")

Le site parle TOUJOURS de :
- Temps gagné (en heures et minutes)
- Missions sauvées (en nombre concret)
- Argent économisé (en euros)
- Simplicité d'utilisation (import CSV → résultats en 2 min)

### La cible

Directeurs et opérateurs d'agences d'intérim en France. Profil : 35-55 ans, pas technophile, sensible au pragmatisme et aux résultats chiffrés. Ils n'achètent pas de la technologie, ils achètent du temps retrouvé.

---

## 2. Architecture Technique

### Stack

```
Framework    : Next.js 14+ (App Router, `app/` directory)
Langage      : TypeScript strict
Styling      : Tailwind CSS 3.4+
Animations   : Framer Motion 11+
Fonts        : Google Fonts — SF Pro Display (fallback: "Satoshi" ou "General Sans" via CDN Fontshare)
Icônes       : Lucide React
Déploiement  : Vercel (config incluse)
Formulaires  : React Hook Form + Zod validation
Graphiques   : Recharts (pour le dashboard démo)
```

### Structure de fichiers

```
scoria-landing/
├── app/
│   ├── layout.tsx              # Layout racine (fonts, metadata, analytics)
│   ├── page.tsx                # Page unique (Single Page App)
│   ├── globals.css             # Tailwind + custom CSS variables
│   └── api/
│       └── contact/
│           └── route.ts        # API route pour le formulaire (mock)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation fixe
│   │   └── Footer.tsx          # Pied de page
│   ├── sections/
│   │   ├── Hero.tsx            # Section héro avec headline
│   │   ├── Problem.tsx         # Section "Le problème"
│   │   ├── Solution.tsx        # Section "La solution"
│   │   ├── DemoInteractive.tsx # Dashboard de démo interactif
│   │   ├── ROICalculator.tsx   # Calculateur de ROI
│   │   ├── HowItWorks.tsx      # Comment ça marche (3 étapes)
│   │   ├── Testimonials.tsx    # Témoignages clients (fictifs)
│   │   ├── Pricing.tsx         # Grille tarifaire
│   │   ├── FAQ.tsx             # Questions fréquentes
│   │   └── CTA.tsx             # Section finale d'appel à l'action
│   ├── ui/
│   │   ├── Button.tsx          # Bouton réutilisable
│   │   ├── Badge.tsx           # Badge / pill
│   │   ├── Card.tsx            # Carte réutilisable
│   │   ├── Input.tsx           # Champ de formulaire
│   │   ├── Slider.tsx          # Slider pour le calculateur ROI
│   │   ├── AnimatedCounter.tsx # Compteur animé (chiffres qui défilent)
│   │   ├── ScoreGauge.tsx      # Jauge circulaire de score 0-100
│   │   └── SectionWrapper.tsx  # Wrapper de section avec animation au scroll
│   └── demo/
│       ├── AgentTable.tsx      # Tableau des agents scorés
│       ├── TimeSlotPicker.tsx  # Sélecteur de créneau (jour + heure)
│       └── ScoreChart.tsx      # Graphique des scores par heure
├── data/
│   ├── agents.ts               # Données fictives des agents
│   ├── testimonials.ts         # Témoignages fictifs
│   ├── faq.ts                  # Questions/réponses FAQ
│   └── pricing.ts              # Données des paliers tarifaires
├── lib/
│   ├── scoring.ts              # Faux algorithme de scoring
│   ├── roi.ts                  # Calcul du ROI
│   ├── animations.ts           # Variants Framer Motion réutilisables
│   └── utils.ts                # Utilitaires (cn, formatCurrency, etc.)
├── public/
│   ├── og-image.png            # Image OpenGraph (1200x630)
│   └── favicon.ico
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── next.config.js
```

---

## 3. Design System

### Philosophie visuelle

**Inspiration Apple** : espace blanc généreux, typographie comme élément principal, animations fluides et subtiles, zéro bruit visuel. Le site doit donner l'impression de respirer. Chaque pixel a un rôle.

### Palette de couleurs (CSS Variables dans `globals.css`)

```css
:root {
  /* Base */
  --color-bg:            #FAFAFA;
  --color-bg-white:      #FFFFFF;
  --color-bg-subtle:     #F5F5F7;

  /* Texte */
  --color-text-primary:  #1D1D1F;
  --color-text-secondary:#86868B;
  --color-text-tertiary: #AEAEB2;

  /* Accent — Bleu ScorIA */
  --color-accent:        #0071E3;
  --color-accent-hover:  #0077ED;
  --color-accent-light:  #E8F2FF;
  --color-accent-subtle: #F0F7FF;

  /* Succès / ROI */
  --color-success:       #28A745;
  --color-success-light: #E8F5E9;

  /* Score heatmap */
  --color-score-high:    #34C759;
  --color-score-mid:     #FF9500;
  --color-score-low:     #FF3B30;

  /* Bordures */
  --color-border:        #E5E5EA;
  --color-border-subtle: #F0F0F2;

  /* Ombres */
  --shadow-sm:   0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:   0 4px 12px rgba(0,0,0,0.06);
  --shadow-lg:   0 12px 40px rgba(0,0,0,0.08);
  --shadow-xl:   0 24px 60px rgba(0,0,0,0.10);
}
```

### Typographie

```css
/* Font principale : utiliser Satoshi (Fontshare CDN) */
/* URL : https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap */

body {
  font-family: 'Satoshi', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 17px;
  line-height: 1.65;
  color: var(--color-text-primary);
  -webkit-font-smoothing: antialiased;
}

/* Hiérarchie */
h1 { font-size: clamp(2.75rem, 6vw, 4.5rem); font-weight: 900; letter-spacing: -0.035em; line-height: 1.08; }
h2 { font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.025em; line-height: 1.15; }
h3 { font-size: clamp(1.25rem, 2vw, 1.5rem); font-weight: 700; letter-spacing: -0.015em; line-height: 1.3; }
p.lead { font-size: clamp(1.125rem, 1.5vw, 1.375rem); color: var(--color-text-secondary); line-height: 1.6; }
```

### Espacements

```
Section padding (desktop) : py-32 (128px vertical)
Section padding (mobile)  : py-20 (80px vertical)
Container max-width       : max-w-6xl (1152px) — sauf Hero qui va jusqu'à max-w-7xl
Section gap interne       : gap-20 (80px) entre titre et contenu
Card padding              : p-8 (32px)
Card border-radius        : rounded-2xl (16px)
Button border-radius      : rounded-full (999px)
```

### Composants UI

#### Button.tsx
Deux variantes :
- **Primary** : bg bleu accent, texte blanc, padding px-8 py-4, hover scale(1.02) + shadow, transition 300ms ease
- **Secondary** : bg transparent, border 1px solid border-color, texte primary, hover bg-subtle

Toujours `rounded-full`. Toujours `font-medium`. Toujours `text-[15px]`.

#### Card.tsx
- Background : blanc pur (`#FFFFFF`)
- Border : `1px solid var(--color-border-subtle)`
- Shadow : `var(--shadow-sm)` par défaut, `var(--shadow-md)` on hover
- Transition : `all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)`
- Border-radius : `rounded-2xl`

#### ScoreGauge.tsx
Jauge circulaire SVG :
- Cercle de fond : stroke `#F0F0F2`, stroke-width 8
- Cercle de valeur : stroke coloré selon le score (high/mid/low), stroke-dasharray animé
- Chiffre au centre : font-weight 900, font-size 2rem
- Animation : le cercle se remplit de 0 au score cible en 1.5s avec easing `easeOut`

#### AnimatedCounter.tsx
Compteur numérique qui défile de 0 à la valeur cible quand il entre dans le viewport :
- Utiliser `useInView` de Framer Motion pour détecter l'entrée
- Animation de 2s avec easing
- Formater les nombres : `12 450 €` (espace pour séparateur de milliers, convention FR)

---

## 4. Structure des Pages & Sections

Le site est une **Single Page Application** (une seule page, navigation par scroll + ancres). Ordre strict des sections :

### 4.1 Navbar (fixe en haut)

```
[Logo "ScorIA"]                    [Fonctionnement] [Démo] [Tarifs] [FAQ]  [Essai gratuit →]
```

- Fond : transparent au top, `bg-white/80 backdrop-blur-xl` après scroll de 50px
- Transition fluide entre les deux états
- Le bouton "Essai gratuit" est le CTA primary (bleu)
- Logo : le mot "ScorIA" en font-weight 900, avec le "IA" en couleur accent
- Mobile : hamburger menu avec slide-in depuis la droite
- Hauteur : h-16 (64px)

### 4.2 Hero Section

**Layout** : centré, pleine largeur, hauteur min `min-h-[90vh]`

```
[Badge animé : "Nouveau — 30 jours d'essai gratuit"]

# Chaque minute au téléphone
# est une mission perdue.

ScorIA analyse votre historique d'appels et vous dit
exactement qui appeler en premier. Résultat : vos missions
urgentes sont pourvues 3× plus vite.

[Essai gratuit — 30 jours]   [Voir la démo ↓]

                    ┌─────────────────────────┐
                    │   APERÇU DU DASHBOARD   │
                    │    (mockup screenshot    │
                    │     généré en CSS)       │
                    └─────────────────────────┘

[  "2h → 20 min"  ]  [  "+34% missions pourvues"  ]  [  "150+ agences"  ]
  Temps de recherche     Taux de remplissage           Nous font confiance
```

**Éléments** :
- Le badge en haut est un pill avec bg accent-light, text accent, icône sparkle
- Le headline utilise `<h1>` avec font-weight 900, gradient text optionnel (dark → accent) sur "mission perdue"
- Le sous-titre est en `color-text-secondary`, max-w-2xl, text-center
- Les deux boutons sont côte à côte, le premier primary (bleu), le second secondary (outline)
- Le mockup du dashboard est un composant CSS pur (pas d'image) qui simule un mini-dashboard avec des scores et des noms — voir section 6 pour les specs
- Les 3 stats en bas sont des `AnimatedCounter` qui se déclenchent au scroll

### 4.3 Problem Section — "Le problème"

**Titre** : "Chaque jour, le même scénario."

**Layout** : deux colonnes sur desktop. Gauche = texte, Droite = animation.

Colonne gauche (texte) :
```
Votre téléphone sonne. Un client a besoin d'un remplacement
pour demain 7h. Vous ouvrez votre fichier Excel, vous commencez
à appeler. Premier contact : messagerie. Deuxième : pas
disponible. Troisième : refuse. Quatrième : ne décroche pas.

45 minutes plus tard, vous avez passé 12 appels pour trouver
1 personne. Et pendant ce temps, 2 autres missions urgentes
sont arrivées.

Ce n'est pas un problème de volonté. C'est un problème
de méthode.
```

Colonne droite (animation) :
- Simuler visuellement une "pile d'appels" : des cartes empilées avec des noms fictifs
- Chaque carte a un statut (❌ Pas de réponse, ❌ Refusé, ❌ Messagerie) qui apparaît l'un après l'autre
- Animation séquentielle : les cartes glissent et disparaissent une par une
- La dernière carte a un ✅ Accepté — et un timer "47 minutes" s'affiche
- L'animation se joue au scroll quand la section entre dans le viewport

### 4.4 Solution Section — "ScorIA change la donne."

**Layout** : texte centré + un avant/après

```
                    ScorIA change la donne.

Au lieu d'appeler au hasard, appelez dans le bon ordre.
Notre algorithme analyse l'historique de chaque intérimaire —
quand il décroche, quand il accepte, quel jour, quelle heure —
et vous donne une liste triée par probabilité de dire "oui".

        ┌─── AVANT ──────┐        ┌─── AVEC SCORIA ────┐
        │ 12 appels       │        │ 3 appels            │
        │ 47 minutes      │   →    │ 8 minutes            │
        │ 1 mission        │        │ 1 mission            │
        │ pourvue          │        │ pourvue              │
        └─────────────────┘        └──────────────────────┘
```

Le bloc "AVANT / AVEC SCORIA" est un composant visuel avec :
- Deux cartes côte à côte
- Une flèche animée au centre
- Les chiffres "AVANT" sont en rouge atténué
- Les chiffres "AVEC SCORIA" sont en vert accent
- Les chiffres utilisent `AnimatedCounter`

### 4.5 HowItWorks — "Comment ça marche"

**3 étapes**, layout horizontal sur desktop, vertical sur mobile.

```
①                           ②                           ③
Importez votre              Choisissez un               Appelez les
historique                  créneau                     bonnes personnes

Uploadez votre CSV          Sélectionnez le jour        La liste triée
d'appels. 2 minutes,        et l'heure de la mission    s'affiche. Les profils
pas de configuration.       à pourvoir.                 avec le plus haut score
                                                         de disponibilité
                                                         apparaissent en premier.
[Icône : Upload]           [Icône : Calendar]          [Icône : ListOrdered]
```

Chaque étape est une Card avec :
- Un numéro cerclé en haut (fond accent-light, texte accent, rounded-full, 48x48px)
- L'icône Lucide en dessous (taille 32, couleur accent)
- Titre en h3, description en text-secondary
- Animation : les 3 cartes apparaissent en stagger (delay 0, 0.15, 0.3s) avec fade-up

### 4.6 DemoInteractive — "Testez par vous-même"

**C'est la section la plus importante du site.** C'est elle qui doit provoquer le "tilt" dans la tête du visiteur.

**Layout** : pleine largeur, fond `bg-subtle`, padding généreux.

Le composant simule un mini-dashboard fonctionnel :

```
┌──────────────────────────────────────────────────────────────┐
│  📅 Créneau demandé :  [Mardi ▼]  [14:00 ▼]                │
│                                                              │
│  Résultats triés par score de disponibilité :                │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐  │
│  │ #1  Sophie Martin      ██████████████ 94/100   📞 Call │  │
│  │ #2  Karim Benali       █████████████  87/100   📞 Call │  │
│  │ #3  Lucie Garnier      ████████████   79/100   📞 Call │  │
│  │ #4  Thomas Duval       ████████       62/100   📞 Call │  │
│  │ #5  Marie Leroy        ██████         48/100   📞 Call │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌─ Score moyen par heure (Mardi) ─────────────────────┐    │
│  │        📊 Graphique en barres (Recharts)              │    │
│  │  8h  9h  10h  11h  12h  13h  14h  15h  16h  17h     │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                              │
│  💡 "Sophie Martin accepte 89% des missions le mardi         │
│      après-midi. Taux de décrochage : 95%."                  │
└──────────────────────────────────────────────────────────────┘
```

**Comportement interactif** :
- L'utilisateur change le jour et/ou l'heure via les dropdowns
- Le tableau se re-trie INSTANTANÉMENT avec une animation de réordonnancement (layout animation Framer Motion)
- Les scores changent en fonction du créneau sélectionné (utiliser le faux scoring de `lib/scoring.ts`)
- Le graphique se met à jour
- L'insight en bas change dynamiquement ("Sophie accepte X% le [jour] [période]")
- Chaque ligne du tableau a une barre de progression colorée (vert > 70, orange > 40, rouge ≤ 40)
- Le bouton "📞 Call" est décoratif (pas de fonctionnalité réelle)

### 4.7 ROICalculator — "Combien ScorIA vous fait économiser ?"

**Layout** : deux colonnes. Gauche = sliders d'input. Droite = résultats en temps réel.

Inputs (colonne gauche) :
```
Nombre d'intérimaires actifs :     [━━━━━━━●━━━━━] 120
Missions urgentes par semaine :    [━━━━●━━━━━━━━] 15
Taux de missions non pourvues :    [━━━━━━●━━━━━━] 20%
Temps moyen par recherche (min) :  [━━━━━━━●━━━━━] 45
```

Chaque slider :
- Track : h-2, bg `border-subtle`, rounded-full
- Thumb : w-5 h-5, bg-white, shadow-md, border accent
- Label au-dessus, valeur à droite en font-weight 700
- Valeurs par défaut : 120 agents, 15 missions/semaine, 20%, 45 min

Résultats (colonne droite) — mise à jour en temps réel :
```
┌─────────────────────────────────────────┐
│                                         │
│     12 450 €                            │
│     économisés par mois                 │
│                                         │
│     ───────────────────                 │
│                                         │
│     ⏱ 22h gagnées / mois               │
│     ✅ 9 missions sauvées / mois        │
│     📈 ROI : 70× le coût de            │
│        l'abonnement                     │
│                                         │
│     [Commencer l'essai gratuit →]       │
│                                         │
└─────────────────────────────────────────┘
```

**Formules de calcul** (`lib/roi.ts`) :

```typescript
interface ROIInputs {
  agents: number;          // default 120
  missionsPerWeek: number; // default 15
  nonFilledRate: number;   // default 0.20
  avgSearchTime: number;   // default 45 (minutes)
}

interface ROIOutputs {
  moneySavedMonthly: number;     // €
  timeSavedMonthly: number;      // heures
  missionsSavedMonthly: number;  // nombre
  roiMultiple: number;           // x fois le coût de l'abo
}

function calculateROI(inputs: ROIInputs): ROIOutputs {
  const missionsPerMonth = inputs.missionsPerWeek * 4.33;
  const missionsLostPerMonth = missionsPerMonth * inputs.nonFilledRate;

  // ScorIA réduit le taux de non-pourvoi de 60% (hypothèse conservatrice)
  const missionsSaved = Math.round(missionsLostPerMonth * 0.6);

  // Marge moyenne par mission intérim : 180€
  const moneySaved = missionsSaved * 180;

  // Temps : ScorIA réduit le temps de recherche de 70%
  const timeBeforeMinutes = missionsPerMonth * inputs.avgSearchTime;
  const timeAfterMinutes = missionsPerMonth * (inputs.avgSearchTime * 0.3);
  const timeSavedHours = Math.round((timeBeforeMinutes - timeAfterMinutes) / 60);

  // ROI vs abonnement 179€/mois (palier Pro)
  const roiMultiple = Math.round(moneySaved / 179);

  return { moneySavedMonthly: moneySaved, timeSavedMonthly: timeSavedHours, missionsSavedMonthly: missionsSaved, roiMultiple };
}
```

Le grand chiffre en euros utilise `AnimatedCounter` et se met à jour à chaque mouvement de slider.

### 4.8 Testimonials — "Ils utilisent ScorIA"

**3 témoignages** fictifs mais réalistes. Layout en grille 3 colonnes desktop, carousel mobile.

Chaque carte :
- Avatar : initiales dans un cercle coloré (pas de photos)
- Nom + poste + nom d'agence
- Citation en italique entre guillemets français «  »
- Étoiles (5/5) sous la citation
- Animation : fade-up staggeré

### 4.9 Pricing — "Un prix simple"

**3 paliers** en cartes côte à côte. Le palier du milieu (Pro) est mis en avant (légèrement surélevé, bordure accent, badge "Populaire").

```
┌──────────────┐   ┌──── POPULAIRE ────┐   ┌──────────────┐
│   Starter    │   │       Pro         │   │     Scale    │
│              │   │                   │   │              │
│  79€ /mois   │   │  179€ /mois       │   │  349€ /mois  │
│              │   │                   │   │              │
│  Jusqu'à 50  │   │  51 à 200         │   │  201 à 500   │
│  agents      │   │  agents           │   │  agents      │
│              │   │                   │   │              │
│  ✓ Import CSV│   │  ✓ Import CSV     │   │  ✓ Tout Pro  │
│  ✓ Scoring   │   │  ✓ Scoring        │   │  ✓ API REST  │
│  ✓ Dashboard │   │  ✓ Dashboard ROI  │   │  ✓ Connecteur│
│  ✓ Support   │   │  ✓ Prioritaire    │   │    ATS       │
│    email     │   │  ✓ Multi-users    │   │  ✓ Account   │
│              │   │  ✓ Export PDF     │   │    Manager   │
│              │   │                   │   │  ✓ SLA 99.9% │
│              │   │                   │   │              │
│ [Essai 30j]  │   │ [Essai 30j]       │   │ [Contactez-  │
│              │   │                   │   │  nous]       │
└──────────────┘   └───────────────────┘   └──────────────┘

        "30 jours d'essai gratuit sur tous les paliers.
         Sans engagement. Sans carte bancaire."
```

Sous les cartes : un texte rassurant en `text-secondary`, centré.

### 4.10 FAQ — "Questions fréquentes"

**Accordéon** — chaque question s'ouvre/ferme au clic avec une animation smooth (height auto → 0).

### 4.11 CTA Final — "Prêt à gagner du temps ?"

Section pleine largeur, fond `bg-subtle`, centrée.

```
        Prêt à gagner du temps ?

    Rejoignez les agences qui ont déjà
    transformé leur façon de travailler.

    [Démarrer l'essai gratuit — 30 jours]

    Pas de carte bancaire. Configuration en 2 minutes.
```

### 4.12 Footer

```
ScorIA                   Produit              Ressources           Légal
                         Fonctionnement       Blog                 CGV
Scoring intelligent      Tarifs               Aide                 Confidentialité
de disponibilité.        Démo                 Contact              Mentions légales
                         API (bientôt)
© 2026 ScorIA.
Tous droits réservés.
```

Layout 4 colonnes, fond blanc, séparateur top `border-t`. Liens en `text-secondary`, hover `text-primary`.

---

## 5. Données Fictives Complètes

### 5.1 Agents (`data/agents.ts`)

```typescript
export interface Agent {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  photo?: string; // null — on utilise les initiales
  skills: string[];
  globalAcceptRate: number;      // 0-1
  globalPickupRate: number;      // 0-1
  // Matrice de scoring par créneau
  availability: {
    [day: string]: {
      [hour: number]: {
        pickupRate: number;        // 0-1
        acceptRate: number;        // 0-1
        score: number;             // 0-100 (précalculé)
      };
    };
  };
}

export const agents: Agent[] = [
  {
    id: "ag-001",
    firstName: "Sophie",
    lastName: "Martin",
    phone: "06 12 34 56 78",
    skills: ["Manutention", "Logistique"],
    globalAcceptRate: 0.82,
    globalPickupRate: 0.91,
    availability: {
      lundi: {
        8: { pickupRate: 0.95, acceptRate: 0.88, score: 92 },
        9: { pickupRate: 0.93, acceptRate: 0.85, score: 89 },
        10: { pickupRate: 0.90, acceptRate: 0.80, score: 84 },
        11: { pickupRate: 0.88, acceptRate: 0.75, score: 78 },
        12: { pickupRate: 0.60, acceptRate: 0.40, score: 38 },
        13: { pickupRate: 0.65, acceptRate: 0.45, score: 42 },
        14: { pickupRate: 0.92, acceptRate: 0.86, score: 90 },
        15: { pickupRate: 0.91, acceptRate: 0.84, score: 87 },
        16: { pickupRate: 0.89, acceptRate: 0.82, score: 85 },
        17: { pickupRate: 0.85, acceptRate: 0.78, score: 80 },
      },
      mardi: {
        8: { pickupRate: 0.94, acceptRate: 0.90, score: 94 },
        9: { pickupRate: 0.92, acceptRate: 0.87, score: 90 },
        10: { pickupRate: 0.88, acceptRate: 0.82, score: 83 },
        11: { pickupRate: 0.85, acceptRate: 0.78, score: 78 },
        12: { pickupRate: 0.55, acceptRate: 0.35, score: 32 },
        13: { pickupRate: 0.60, acceptRate: 0.42, score: 40 },
        14: { pickupRate: 0.95, acceptRate: 0.89, score: 94 },
        15: { pickupRate: 0.93, acceptRate: 0.88, score: 92 },
        16: { pickupRate: 0.90, acceptRate: 0.85, score: 88 },
        17: { pickupRate: 0.87, acceptRate: 0.80, score: 82 },
      },
      mercredi: {
        8: { pickupRate: 0.80, acceptRate: 0.70, score: 68 },
        9: { pickupRate: 0.78, acceptRate: 0.65, score: 62 },
        10: { pickupRate: 0.75, acceptRate: 0.60, score: 55 },
        11: { pickupRate: 0.72, acceptRate: 0.55, score: 48 },
        12: { pickupRate: 0.50, acceptRate: 0.30, score: 25 },
        13: { pickupRate: 0.55, acceptRate: 0.35, score: 30 },
        14: { pickupRate: 0.82, acceptRate: 0.72, score: 70 },
        15: { pickupRate: 0.80, acceptRate: 0.70, score: 68 },
        16: { pickupRate: 0.78, acceptRate: 0.65, score: 62 },
        17: { pickupRate: 0.70, acceptRate: 0.55, score: 50 },
      },
      jeudi: {
        8: { pickupRate: 0.90, acceptRate: 0.84, score: 86 },
        9: { pickupRate: 0.88, acceptRate: 0.82, score: 83 },
        10: { pickupRate: 0.85, acceptRate: 0.78, score: 78 },
        11: { pickupRate: 0.82, acceptRate: 0.74, score: 72 },
        12: { pickupRate: 0.58, acceptRate: 0.38, score: 34 },
        13: { pickupRate: 0.62, acceptRate: 0.44, score: 42 },
        14: { pickupRate: 0.91, acceptRate: 0.85, score: 88 },
        15: { pickupRate: 0.89, acceptRate: 0.83, score: 85 },
        16: { pickupRate: 0.87, acceptRate: 0.80, score: 82 },
        17: { pickupRate: 0.82, acceptRate: 0.75, score: 75 },
      },
      vendredi: {
        8: { pickupRate: 0.85, acceptRate: 0.78, score: 79 },
        9: { pickupRate: 0.83, acceptRate: 0.75, score: 75 },
        10: { pickupRate: 0.80, acceptRate: 0.70, score: 68 },
        11: { pickupRate: 0.75, acceptRate: 0.62, score: 58 },
        12: { pickupRate: 0.52, acceptRate: 0.32, score: 28 },
        13: { pickupRate: 0.58, acceptRate: 0.38, score: 34 },
        14: { pickupRate: 0.88, acceptRate: 0.80, score: 82 },
        15: { pickupRate: 0.85, acceptRate: 0.78, score: 79 },
        16: { pickupRate: 0.80, acceptRate: 0.72, score: 70 },
        17: { pickupRate: 0.72, acceptRate: 0.60, score: 55 },
      },
    },
  },
  {
    id: "ag-002",
    firstName: "Karim",
    lastName: "Benali",
    phone: "06 23 45 67 89",
    skills: ["BTP", "Manutention"],
    globalAcceptRate: 0.75,
    globalPickupRate: 0.88,
    availability: {
      lundi: {
        8: { pickupRate: 0.92, acceptRate: 0.80, score: 84 },
        9: { pickupRate: 0.90, acceptRate: 0.78, score: 81 },
        10: { pickupRate: 0.88, acceptRate: 0.75, score: 78 },
        11: { pickupRate: 0.85, acceptRate: 0.70, score: 72 },
        12: { pickupRate: 0.55, acceptRate: 0.30, score: 28 },
        13: { pickupRate: 0.60, acceptRate: 0.38, score: 35 },
        14: { pickupRate: 0.90, acceptRate: 0.82, score: 86 },
        15: { pickupRate: 0.88, acceptRate: 0.80, score: 83 },
        16: { pickupRate: 0.85, acceptRate: 0.75, score: 78 },
        17: { pickupRate: 0.80, acceptRate: 0.68, score: 68 },
      },
      mardi: {
        8: { pickupRate: 0.88, acceptRate: 0.82, score: 85 },
        9: { pickupRate: 0.90, acceptRate: 0.85, score: 88 },
        10: { pickupRate: 0.85, acceptRate: 0.78, score: 79 },
        11: { pickupRate: 0.82, acceptRate: 0.72, score: 72 },
        12: { pickupRate: 0.50, acceptRate: 0.28, score: 24 },
        13: { pickupRate: 0.55, acceptRate: 0.35, score: 32 },
        14: { pickupRate: 0.91, acceptRate: 0.84, score: 87 },
        15: { pickupRate: 0.89, acceptRate: 0.82, score: 85 },
        16: { pickupRate: 0.86, acceptRate: 0.78, score: 80 },
        17: { pickupRate: 0.82, acceptRate: 0.72, score: 72 },
      },
      mercredi: {
        8: { pickupRate: 0.70, acceptRate: 0.55, score: 50 },
        9: { pickupRate: 0.68, acceptRate: 0.52, score: 46 },
        10: { pickupRate: 0.65, acceptRate: 0.48, score: 42 },
        11: { pickupRate: 0.60, acceptRate: 0.42, score: 36 },
        12: { pickupRate: 0.40, acceptRate: 0.20, score: 15 },
        13: { pickupRate: 0.45, acceptRate: 0.25, score: 20 },
        14: { pickupRate: 0.72, acceptRate: 0.58, score: 54 },
        15: { pickupRate: 0.70, acceptRate: 0.55, score: 50 },
        16: { pickupRate: 0.65, acceptRate: 0.48, score: 42 },
        17: { pickupRate: 0.58, acceptRate: 0.40, score: 35 },
      },
      jeudi: {
        8: { pickupRate: 0.88, acceptRate: 0.80, score: 82 },
        9: { pickupRate: 0.86, acceptRate: 0.78, score: 80 },
        10: { pickupRate: 0.84, acceptRate: 0.75, score: 76 },
        11: { pickupRate: 0.80, acceptRate: 0.70, score: 70 },
        12: { pickupRate: 0.52, acceptRate: 0.32, score: 28 },
        13: { pickupRate: 0.58, acceptRate: 0.40, score: 36 },
        14: { pickupRate: 0.90, acceptRate: 0.82, score: 85 },
        15: { pickupRate: 0.88, acceptRate: 0.80, score: 82 },
        16: { pickupRate: 0.84, acceptRate: 0.76, score: 78 },
        17: { pickupRate: 0.78, acceptRate: 0.68, score: 66 },
      },
      vendredi: {
        8: { pickupRate: 0.82, acceptRate: 0.74, score: 74 },
        9: { pickupRate: 0.80, acceptRate: 0.70, score: 70 },
        10: { pickupRate: 0.76, acceptRate: 0.65, score: 62 },
        11: { pickupRate: 0.70, acceptRate: 0.58, score: 52 },
        12: { pickupRate: 0.48, acceptRate: 0.28, score: 22 },
        13: { pickupRate: 0.52, acceptRate: 0.32, score: 28 },
        14: { pickupRate: 0.84, acceptRate: 0.76, score: 78 },
        15: { pickupRate: 0.82, acceptRate: 0.74, score: 74 },
        16: { pickupRate: 0.78, acceptRate: 0.68, score: 66 },
        17: { pickupRate: 0.70, acceptRate: 0.58, score: 52 },
      },
    },
  },
  // CONTINUER AVEC CES 8 AGENTS SUPPLÉMENTAIRES (même structure):
  // ag-003: Lucie Garnier     — Accueil, Secrétariat      — globalAccept: 0.70, pickup: 0.85
  // ag-004: Thomas Duval      — BTP, Peinture             — globalAccept: 0.60, pickup: 0.80
  // ag-005: Marie Leroy       — Logistique, Conditionnement— globalAccept: 0.55, pickup: 0.78
  // ag-006: Ahmed Diallo      — Manutention, Cariste       — globalAccept: 0.78, pickup: 0.90
  // ag-007: Chloé Petit       — Accueil, Restauration      — globalAccept: 0.65, pickup: 0.82
  // ag-008: Nicolas Bernard   — BTP, Électricité           — globalAccept: 0.72, pickup: 0.86
  // ag-009: Fatima El Amrani  — Aide à domicile, Ménage    — globalAccept: 0.68, pickup: 0.84
  // ag-010: Julien Moreau     — Logistique, Chauffeur      — globalAccept: 0.58, pickup: 0.76
  //
  // Pour chacun : générer la matrice complète availability (lundi-vendredi, 8h-17h)
  // en respectant les patterns suivants :
  //   - Les scores de midi (12h-13h) sont TOUJOURS les plus bas (pause déjeuner)
  //   - Les scores du matin tôt (8h-9h) et d'après-midi (14h-15h) sont les plus hauts
  //   - Le mercredi est globalement plus bas (effet garde d'enfants)
  //   - Le vendredi après-midi est plus bas que le reste
  //   - Chaque agent a un "jour fort" et un "jour faible" qui lui sont propres
  //   - Le score = floor(pickupRate × acceptRate × 100 + random(-5, +5))
];
```

### 5.2 Témoignages (`data/testimonials.ts`)

```typescript
export const testimonials = [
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
```

### 5.3 FAQ (`data/faq.ts`)

```typescript
export const faqItems = [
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
```

### 5.4 Pricing (`data/pricing.ts`)

```typescript
export const plans = [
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
```

---

## 6. Spécifications Fonctionnelles Détaillées

### 6.1 Faux Scoring (`lib/scoring.ts`)

```typescript
// Ce module simule un scoring sans vrai ML.
// Il utilise les données précalculées dans agents.ts.

export function getScoreForSlot(agent: Agent, day: string, hour: number): number {
  const slot = agent.availability?.[day]?.[hour];
  if (!slot) {
    // Fallback : score basé sur les moyennes globales avec du bruit
    const base = Math.round(agent.globalAcceptRate * agent.globalPickupRate * 100);
    const noise = Math.floor(Math.random() * 10) - 5;
    return Math.max(0, Math.min(100, base + noise));
  }
  return slot.score;
}

export function rankAgentsForSlot(agents: Agent[], day: string, hour: number): RankedAgent[] {
  return agents
    .map(agent => ({
      ...agent,
      currentScore: getScoreForSlot(agent, day, hour),
      insight: generateInsight(agent, day, hour),
    }))
    .sort((a, b) => b.currentScore - a.currentScore);
}

export function generateInsight(agent: Agent, day: string, hour: number): string {
  const slot = agent.availability?.[day]?.[hour];
  if (!slot) return `Données insuffisantes pour ${agent.firstName} sur ce créneau.`;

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
```

### 6.2 Dashboard Démo — Comportement détaillé

Le composant `DemoInteractive.tsx` contient :

**TimeSlotPicker** :
- Deux `<select>` stylisés (jour + heure) OU deux rangées de boutons pilules
- Jours : Lundi, Mardi, Mercredi, Jeudi, Vendredi
- Heures : 8h, 9h, 10h, 11h, 12h, 13h, 14h, 15h, 16h, 17h
- Le jour et l'heure sélectionnés ont un fond bleu accent
- Valeurs par défaut : Mardi, 14h (car c'est le créneau avec les meilleurs scores dans nos données)

**AgentTable** :
- Colonnes : Rang (#), Nom, Score (barre + chiffre), Taux décrochage, Taux acceptation, Action
- Les barres de score sont colorées : vert (≥70), orange (40-69), rouge (<40)
- La largeur de la barre est proportionnelle au score (score/100 × largeur max)
- Quand le créneau change :
  1. Les lignes se fondent en transparent (opacity 0, 150ms)
  2. Les données se recalculent
  3. Les lignes réapparaissent dans le nouvel ordre (opacity 1, stagger 50ms par ligne)
  4. Utiliser `AnimatePresence` + `layoutId` de Framer Motion pour un réordonnancement fluide

**ScoreChart** :
- Graphique en barres (Recharts `BarChart`)
- Axe X : heures (8h à 17h)
- Axe Y : score moyen de tous les agents pour chaque heure du jour sélectionné
- La barre de l'heure sélectionnée est en bleu accent, les autres en gris clair
- Tooltip au hover avec le score exact
- Le graphique se met à jour quand le jour change (animation de transition)

**Insight Box** :
- Sous le tableau, une boîte avec un fond `accent-subtle`, bordure gauche bleue
- Affiche l'insight du premier agent du classement (celui avec le meilleur score)
- L'insight change quand le créneau ou l'agent change
- Icône ampoule (💡) à gauche

### 6.3 Hero Dashboard Mockup

Le mockup dans la section Hero est un composant CSS pur (PAS une image) qui montre un aperçu miniature du dashboard. Il doit :
- Être dans un cadre arrondi avec shadow-xl
- Avoir une fausse barre de titre (3 points colorés macOS-style)
- Montrer 3-4 lignes d'agents avec des barres de score colorées
- Être légèrement incliné en perspective (`transform: perspective(1000px) rotateY(-5deg) rotateX(5deg)`)
- Avoir un effet de "glass" léger sur les bords
- Être purement décoratif (pas interactif)

### 6.4 Formulaire de contact (CTA)

Le formulaire de la section CTA et du bouton "Essai gratuit" ouvre un modal avec :
- Champ : Nom complet (required)
- Champ : Email professionnel (required, validation email)
- Champ : Téléphone (optionnel)
- Champ : Nombre d'intérimaires (select : "Moins de 50", "50-200", "200-500", "500+")
- Bouton submit : "Démarrer mon essai gratuit"
- Validation avec Zod + React Hook Form
- Au submit : animation de succès (checkmark animé), message "Merci ! Nous vous contactons sous 24h."
- L'API route `app/api/contact/route.ts` retourne un mock 200 OK (pas de vrai backend)

---

## 7. Animations & Micro-interactions

### Variants Framer Motion (`lib/animations.ts`)

```typescript
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};
```

### SectionWrapper

Chaque section est wrappée dans un composant `SectionWrapper` qui :
- Utilise `useInView` de Framer Motion avec `{ once: true, margin: "-100px" }`
- Applique `fadeUp` quand la section entre dans le viewport
- Accepte un `id` pour la navigation par ancre

### Règles d'animation

1. **Jamais d'animation au-dessus de 0.8s** — tout doit rester rapide et snappy
2. **Easing systématique** : `[0.25, 0.1, 0.25, 1]` (cubic-bezier similaire à Apple)
3. **Stagger maximum** : 0.15s entre les éléments (au-delà ça paraît lent)
4. **Les animations ne se jouent qu'une fois** (`once: true`) — pas de replay au re-scroll
5. **Les compteurs AnimatedCounter utilisent `useInView`** pour ne démarrer que quand ils sont visibles
6. **Le hover sur les boutons** : `scale(1.02)` + shadow transition, durée 200ms
7. **Le hover sur les cartes** : `translateY(-4px)` + shadow-md → shadow-lg, durée 300ms
8. **Les transitions de page dans le dashboard démo** : layout animation, durée 300ms

---

## 8. SEO, Performance & Accessibilité

### Metadata (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  title: "ScorIA — Scoring intelligent de disponibilité pour l'intérim",
  description: "Arrêtez d'appeler au hasard. ScorIA analyse votre historique d'appels et vous dit exactement qui contacter en premier pour pourvoir vos missions urgentes.",
  keywords: ["intérim", "scoring", "disponibilité", "agence d'intérim", "remplacement urgence", "staffing"],
  openGraph: {
    title: "ScorIA — Pourvoir vos missions 3× plus vite",
    description: "L'outil qui transforme vos listes de contacts en files d'attente intelligentes.",
    url: "https://scoria.fr",
    siteName: "ScorIA",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScorIA — Scoring intelligent de disponibilité",
    description: "Pourvoir vos missions urgentes 3× plus vite.",
  },
  robots: { index: true, follow: true },
};
```

### Performance

- Toutes les images en `next/image` avec `loading="lazy"`
- Fonts préchargées via `next/font` ou `<link rel="preload">`
- Recharts importé en `dynamic(() => import(...), { ssr: false })` pour réduire le bundle
- Composants de sections chargés avec `React.lazy` si besoin
- Score Lighthouse cible : 95+ en Performance, 100 en Accessibilité

### Accessibilité

- Tous les boutons ont un `aria-label` explicite
- Les sliders du calculateur ROI ont `aria-valuemin`, `aria-valuemax`, `aria-valuenow`
- Contraste minimum WCAG AA sur tous les textes
- Navigation clavier fonctionnelle (tab order logique, focus visible)
- L'accordéon FAQ utilise `role="region"` + `aria-expanded`
- Préférence `prefers-reduced-motion` : désactiver les animations si activée

---

## 9. Fichiers à Générer

### Liste exhaustive

```
scoria-landing/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── postcss.config.js
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/contact/route.ts
├── components/
│   ├── layout/Navbar.tsx
│   ├── layout/Footer.tsx
│   ├── sections/Hero.tsx
│   ├── sections/Problem.tsx
│   ├── sections/Solution.tsx
│   ├── sections/HowItWorks.tsx
│   ├── sections/DemoInteractive.tsx
│   ├── sections/ROICalculator.tsx
│   ├── sections/Testimonials.tsx
│   ├── sections/Pricing.tsx
│   ├── sections/FAQ.tsx
│   ├── sections/CTA.tsx
│   ├── ui/Button.tsx
│   ├── ui/Badge.tsx
│   ├── ui/Card.tsx
│   ├── ui/Input.tsx
│   ├── ui/Slider.tsx
│   ├── ui/AnimatedCounter.tsx
│   ├── ui/ScoreGauge.tsx
│   ├── ui/SectionWrapper.tsx
│   ├── ui/Modal.tsx
│   ├── demo/AgentTable.tsx
│   ├── demo/TimeSlotPicker.tsx
│   └── demo/ScoreChart.tsx
├── data/
│   ├── agents.ts
│   ├── testimonials.ts
│   ├── faq.ts
│   └── pricing.ts
├── lib/
│   ├── scoring.ts
│   ├── roi.ts
│   ├── animations.ts
│   └── utils.ts
└── public/
    └── favicon.ico
```

**Règle** : CHAQUE fichier de cette liste doit être créé. Aucun fichier "à compléter plus tard". Tout le code est complet, fonctionnel et prêt à `npm run dev`.

---

## 10. Critères de Validation

Le site est considéré comme terminé quand **TOUS** ces critères sont remplis :

### Fonctionnel
- [ ] `npm run dev` lance le site sans erreur
- [ ] `npm run build` compile sans erreur ni warning TypeScript
- [ ] La navigation par ancre fonctionne (clic sur "Démo" scroll vers la section démo)
- [ ] La navbar change de style au scroll
- [ ] Le dashboard démo est interactif (changement jour/heure → tableau mis à jour)
- [ ] Le calculateur ROI met à jour les résultats en temps réel
- [ ] L'accordéon FAQ s'ouvre et se ferme sans bug
- [ ] Le formulaire valide les champs et affiche un message de succès
- [ ] Le site est responsive (mobile, tablette, desktop)
- [ ] Les animations se jouent au scroll

### Visuel
- [ ] Le thème est cohérent avec l'esthétique Apple (blanc, épuré, typographie soignée)
- [ ] Aucune police générique (pas d'Arial, Inter, Roboto)
- [ ] Les couleurs respectent les CSS variables définies
- [ ] Les espacements sont généreux (minimum py-20 par section)
- [ ] Les cartes ont des coins arrondis (rounded-2xl) et des ombres subtiles
- [ ] Les boutons sont `rounded-full`
- [ ] Le contraste est suffisant (WCAG AA minimum)

### Performance
- [ ] Lighthouse Performance ≥ 90
- [ ] Lighthouse Accessibility = 100
- [ ] Pas de layout shift visible (CLS < 0.1)
- [ ] Les fonts sont préchargées

### Code
- [ ] TypeScript strict, aucun `any`
- [ ] Composants modulaires et réutilisables
- [ ] Données fictives complètes (10 agents, 3 témoignages, 8 FAQ, 3 plans tarifaires)
- [ ] Les 10 agents ont une matrice de disponibilité complète (lundi-vendredi, 8h-17h)

---

## RAPPEL FINAL

Ce site est la première impression de ScorIA. Il doit :
1. **Faire comprendre le problème** en 5 secondes
2. **Démontrer la solution** de manière interactive
3. **Quantifier la valeur** avec le calculateur ROI
4. **Rassurer** avec les témoignages et le FAQ
5. **Convertir** avec un CTA clair et un essai gratuit sans friction

Aucune section n'est optionnelle. Aucun composant n'est "nice to have". Tout est essentiel.

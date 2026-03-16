import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScorIA — Scoring intelligent de disponibilité pour l'intérim",
  description:
    "Arrêtez d'appeler au hasard. ScorIA analyse votre historique d'appels et vous dit exactement qui contacter en premier pour pourvoir vos missions urgentes.",
  keywords: ["intérim", "scoring", "disponibilité", "agence d'intérim", "remplacement urgence", "staffing"],
  openGraph: {
    title: "ScorIA — Pourvoir vos missions 3× plus vite",
    description:
      "L'outil qui transforme vos listes de contacts en files d'attente intelligentes.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

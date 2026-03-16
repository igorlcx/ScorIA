export function Footer() {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: "Produit",
      links: [
        { label: "Fonctionnement", href: "#how-it-works" },
        { label: "Tarifs", href: "#pricing" },
        { label: "Démo", href: "#demo" },
        { label: "API (bientôt)", href: "#" },
      ],
    },
    {
      title: "Ressources",
      links: [
        { label: "Blog", href: "#" },
        { label: "Aide", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Légal",
      links: [
        { label: "CGV", href: "#" },
        { label: "Confidentialité", href: "#" },
        { label: "Mentions légales", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-[var(--color-border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-xl font-black tracking-tight text-[var(--color-text-primary)] mb-3">
              Scor<span className="text-[var(--color-accent)]">IA</span>
            </p>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-[200px]">
              Scoring intelligent de disponibilité pour agences d&apos;intérim.
            </p>
          </div>

          {/* Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border-subtle)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--color-text-tertiary)]">
            © {currentYear} ScorIA. Tous droits réservés.
          </p>
          <p className="text-sm text-[var(--color-text-tertiary)]">
            Fait avec soin en France 🇫🇷
          </p>
        </div>
      </div>
    </footer>
  );
}

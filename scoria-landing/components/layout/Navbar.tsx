"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onCTAClick: () => void;
}

const navLinks = [
  { label: "Fonctionnement", href: "#how-it-works" },
  { label: "Démo", href: "#demo" },
  { label: "Tarifs", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onCTAClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-[var(--color-border-subtle)] shadow-[var(--shadow-sm)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Navigation principale">
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-black tracking-tight text-[var(--color-text-primary)]"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          Scor<span className="text-[var(--color-accent)]">IA</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNavClick(href)}
              className="text-[15px] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200 font-medium"
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA + Mobile trigger */}
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Button size="sm" onClick={onCTAClick} aria-label="Démarrer l'essai gratuit">
              Essai gratuit →
            </Button>
          </div>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-[var(--color-bg-subtle)] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 top-16 bg-white z-30 p-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                className="text-xl font-semibold text-left text-[var(--color-text-primary)] py-2 border-b border-[var(--color-border-subtle)]"
              >
                {label}
              </button>
            ))}
            <Button onClick={() => { setMenuOpen(false); onCTAClick(); }} className="mt-4">
              Essai gratuit — 30 jours
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

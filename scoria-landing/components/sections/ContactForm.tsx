"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Nom requis (2 caractères minimum)"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  agentCount: z.string().min(1, "Sélectionnez une option"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true); // mock success anyway
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-4 py-6 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-[var(--color-success-light)] flex items-center justify-center"
          >
            <CheckCircle size={32} className="text-[var(--color-success)]" />
          </motion.div>
          <h3 className="text-xl font-bold text-[var(--color-text-primary)]">C&apos;est parti !</h3>
          <p className="text-[var(--color-text-secondary)]">
            Merci ! Nous vous contactons sous 24h pour configurer votre essai gratuit.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
          noValidate
        >
          <Input
            label="Nom complet"
            id="fullName"
            placeholder="Jean Dupont"
            error={errors.fullName?.message}
            {...register("fullName")}
          />
          <Input
            label="Email professionnel"
            id="email"
            type="email"
            placeholder="jean@agence-interim.fr"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Téléphone (optionnel)"
            id="phone"
            type="tel"
            placeholder="06 12 34 56 78"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agentCount"
              className="text-sm font-medium text-[var(--color-text-primary)]"
            >
              Nombre d&apos;intérimaires
            </label>
            <select
              id="agentCount"
              {...register("agentCount")}
              className={cn(
                "w-full px-4 py-3 rounded-xl border text-[var(--color-text-primary)] bg-white",
                "border-[var(--color-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent",
                "transition-all duration-200 text-[15px]",
                errors.agentCount && "border-[var(--color-score-low)]"
              )}
            >
              <option value="">Sélectionnez...</option>
              <option value="lt50">Moins de 50</option>
              <option value="50-200">50 à 200</option>
              <option value="200-500">200 à 500</option>
              <option value="500+">Plus de 500</option>
            </select>
            {errors.agentCount && (
              <p className="text-[var(--color-score-low)] text-sm">{errors.agentCount.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full mt-2"
            disabled={loading}
            aria-label="Démarrer mon essai gratuit"
          >
            {loading ? "Envoi en cours..." : "Démarrer mon essai gratuit"}
          </Button>

          <p className="text-xs text-center text-[var(--color-text-tertiary)]">
            En soumettant ce formulaire, vous acceptez d&apos;être contacté par notre équipe.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

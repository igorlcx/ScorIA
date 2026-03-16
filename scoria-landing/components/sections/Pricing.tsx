"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { plans } from "@/data/pricing";
import { stagger, fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface PricingProps {
  onCTAClick: () => void;
}

export function Pricing({ onCTAClick }: PricingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="pricing" background="white">
      <div ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Un prix simple</h2>
          <p className="lead max-w-xl mx-auto">
            Choisissez le palier adapté à votre agence. Changez quand vous voulez.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              className={cn(plan.highlighted && "md:-mt-4")}
            >
              <div
                className={cn(
                  "rounded-2xl p-8 border flex flex-col gap-6",
                  plan.highlighted
                    ? "bg-white border-[var(--color-accent)] shadow-[0_0_0_3px_var(--color-accent-light),var(--shadow-lg)]"
                    : "bg-white border-[var(--color-border-subtle)] shadow-[var(--shadow-sm)]"
                )}
              >
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-[var(--color-text-primary)]">{plan.name}</h3>
                    {plan.badge && <Badge variant="accent">{plan.badge}</Badge>}
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-black text-[var(--color-text-primary)]">{plan.price}€</span>
                    <span className="text-[var(--color-text-secondary)]">/{plan.period}</span>
                  </div>
                  <p className="text-sm text-[var(--color-accent)] font-semibold">{plan.agents}</p>
                </div>

                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="flex flex-col gap-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="text-[var(--color-success)] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[var(--color-text-secondary)]">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.highlighted ? "primary" : "secondary"}
                  onClick={plan.name !== "Scale" ? onCTAClick : undefined}
                  className="w-full"
                  aria-label={plan.cta}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reassurance */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center text-[var(--color-text-secondary)] mt-10 text-[15px]"
        >
          30 jours d&apos;essai gratuit sur tous les paliers. Sans engagement. Sans carte bancaire.
        </motion.p>
      </div>
    </SectionWrapper>
  );
}

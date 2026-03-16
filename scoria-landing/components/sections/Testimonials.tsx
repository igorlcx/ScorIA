"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Card } from "@/components/ui/Card";
import { testimonials } from "@/data/testimonials";
import { stagger, fadeUp } from "@/lib/animations";

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="testimonials" background="subtle">
      <div ref={ref}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="mb-4">Ils utilisent ScorIA</h2>
          <p className="lead max-w-xl mx-auto">
            Des agences d&apos;intérim partout en France qui ont transformé leur méthode de travail.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={fadeUp}>
              <Card className="h-full flex flex-col gap-6" hover>
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="var(--color-score-mid)" stroke="none" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-[var(--color-text-secondary)] text-[15px] leading-relaxed italic flex-1">
                  &laquo;&nbsp;{testimonial.quote}&nbsp;&raquo;
                </p>
                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-[var(--color-border-subtle)]">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ backgroundColor: testimonial.color }}
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[var(--color-text-primary)]">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-secondary)]">
                      {testimonial.role} — {testimonial.company}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

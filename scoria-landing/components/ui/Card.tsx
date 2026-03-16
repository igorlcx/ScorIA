"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  highlighted?: boolean;
}

export function Card({ children, className, hover = true, highlighted = false }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: "var(--shadow-lg)" } : undefined}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn(
        "bg-white rounded-2xl p-8",
        "border",
        highlighted
          ? "border-[var(--color-accent)] shadow-[0_0_0_2px_var(--color-accent-light),var(--shadow-md)]"
          : "border-[var(--color-border-subtle)] shadow-[var(--shadow-sm)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

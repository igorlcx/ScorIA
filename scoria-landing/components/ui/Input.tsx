import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-[var(--color-text-primary)]"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full px-4 py-3 rounded-xl border text-[var(--color-text-primary)] bg-white",
            "border-[var(--color-border)] placeholder:text-[var(--color-text-tertiary)]",
            "focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent",
            "transition-all duration-200 text-[15px]",
            error && "border-[var(--color-score-low)] focus:ring-[var(--color-score-low)]",
            className
          )}
          {...props}
        />
        {error && (
          <p className="text-[var(--color-score-low)] text-sm">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

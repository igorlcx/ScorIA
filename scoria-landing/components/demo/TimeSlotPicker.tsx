"use client";

import { cn } from "@/lib/utils";
import type { DayKey } from "@/data/agents";

const DAYS: { key: DayKey; label: string }[] = [
  { key: "lundi", label: "Lun" },
  { key: "mardi", label: "Mar" },
  { key: "mercredi", label: "Mer" },
  { key: "jeudi", label: "Jeu" },
  { key: "vendredi", label: "Ven" },
];

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

interface TimeSlotPickerProps {
  selectedDay: DayKey;
  selectedHour: number;
  onDayChange: (day: DayKey) => void;
  onHourChange: (hour: number) => void;
}

export function TimeSlotPicker({
  selectedDay,
  selectedHour,
  onDayChange,
  onHourChange,
}: TimeSlotPickerProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">Jour</p>
        <div className="flex gap-2 flex-wrap">
          {DAYS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => onDayChange(key)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                selectedDay === key
                  ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)]"
                  : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              )}
              aria-pressed={selectedDay === key}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">Heure</p>
        <div className="flex gap-2 flex-wrap">
          {HOURS.map((hour) => (
            <button
              key={hour}
              onClick={() => onHourChange(hour)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border",
                selectedHour === hour
                  ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)]"
                  : "bg-white text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              )}
              aria-pressed={selectedHour === hour}
            >
              {hour}h
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

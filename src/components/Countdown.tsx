"use client";

import { motion } from "framer-motion";

import { useCountdown } from "@/hooks/useCountdown";
import { viewportOnce } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

/**
 * Live countdown to the ceremony.
 * Four cards (Hari / Jam / Menit / Detik) that tick once per second.
 */
export function Countdown({
  targetIso,
  tone = "dark",
}: {
  targetIso: string;
  tone?: "dark" | "light";
}) {
  const { days, hours, minutes, seconds, isPast } = useCountdown(targetIso);

  const units = [
    { label: "Hari", value: days },
    { label: "Jam", value: hours },
    { label: "Menit", value: minutes },
    { label: "Detik", value: seconds },
  ];

  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border px-1 py-4 shadow-sm backdrop-blur sm:py-6",
              tone === "light"
                ? "border-cream/20 bg-cream/10 text-cream"
                : "border-forest/10 bg-white/80 text-forest",
            )}
          >
            <span className="font-serif text-3xl font-medium tabular-nums sm:text-4xl">
              {pad(unit.value)}
            </span>
            <span
              className={cn(
                "mt-1 text-[0.6rem] uppercase tracking-widest sm:text-xs",
                tone === "light" ? "text-cream/70" : "text-charcoal/60",
              )}
            >
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>

      {isPast ? (
        <p
          className={cn(
            "mt-4 text-center text-xs italic",
            tone === "light" ? "text-cream/70" : "text-charcoal/60",
          )}
        >
          Alhamdulillah, hari bahagia telah tiba.
        </p>
      ) : null}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Consistent section header: a gold eyebrow label, a serif title and an
 * optional supporting line. Children are staggered in on scroll.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  /** "dark" for light backgrounds, "light" for the forest sections. */
  tone?: "dark" | "light";
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn("mx-auto max-w-2xl text-center", className)}
    >
      {eyebrow ? (
        <motion.p
          variants={fadeUp}
          className={cn("eyebrow", tone === "light" && "text-gold-light")}
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h2
        variants={fadeUp}
        className={cn(
          "mt-3 text-3xl font-medium sm:text-4xl",
          tone === "light" ? "text-cream" : "text-forest",
        )}
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <motion.p
          variants={fadeUp}
          className={cn(
            "mt-4 text-sm leading-relaxed text-balance sm:text-base",
            tone === "light" ? "text-cream/75" : "text-charcoal/70",
          )}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

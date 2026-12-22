"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { loveStory, loveStoryIntro, loveStoryOutro } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Vertical "Love Story" timeline.
 *
 * A gold rail sits on the left for mobile and down the centre on `sm+`, where
 * the milestones alternate sides. Each entry is a two-column grid row so the
 * alignment stays robust regardless of text length.
 */
export function LoveStory() {
  if (loveStory.length === 0) return null;

  return (
    <section className="relative bg-forest py-20">
      <SectionHeading
        tone="light"
        eyebrow="Our Journey"
        title="Love Story"
        subtitle={loveStoryIntro}
      />

      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mx-auto mt-16 max-w-3xl px-5 sm:px-8"
      >
        {/* The vertical rail. */}
        <span
          aria-hidden
          className="absolute left-[2rem] top-2 h-[calc(100%-1rem)] w-px bg-gold/30 sm:left-1/2"
        />

        {loveStory.map((milestone, index) => {
          const isLeft = index % 2 === 0;

          return (
            <motion.li
              key={milestone.year}
              variants={fadeUp}
              className="relative mb-12 pl-14 last:mb-0 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0"
            >
              {/* Node sitting on the rail. */}
              <span
                aria-hidden
                className="absolute left-[2rem] top-1 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-gold/50 bg-forest text-gold sm:left-1/2"
              >
                <Heart className="h-3.5 w-3.5" />
              </span>

              <div
                className={cn(
                  isLeft
                    ? "sm:col-start-1 sm:pr-6 sm:text-right"
                    : "sm:col-start-2 sm:pl-6 sm:text-left",
                )}
              >
                <p className="font-serif text-2xl text-gold-light">{milestone.year}</p>
                <h3 className="mt-1 text-lg font-medium text-cream">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  {milestone.description}
                </p>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mt-14 max-w-xl px-6 text-center"
      >
        <div className="divider mb-6" />
        <p className="text-sm leading-relaxed text-cream/80 sm:text-base">
          {loveStoryOutro.reflection}
        </p>
        <p className="mt-5 font-serif text-xl italic leading-relaxed text-gold-light">
          {loveStoryOutro.closing}
        </p>
      </motion.div>
    </section>
  );
}

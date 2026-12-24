import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "left" }: { eyebrow: string; title: ReactNode; intro?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.95] tracking-wide text-primary-glow sm:text-5xl lg:text-6xl">{title}</h2>
      {intro && <p className="mt-5 text-base italic leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>}
    </Reveal>
  );
}

export function SlideFrame({ left = "Dofinta / Workforce Intelligence", right = "dofinta.net" }: { left?: string; right?: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 hidden justify-between px-8 pt-6 text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground/70 md:flex">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

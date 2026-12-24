import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { scrollToSection } from "@/lib/scrollToSection";
import heroImage from "../../assets/Hero.png";

const bars = [72, 58, 86, 44, 66];

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      <img
        src={heroImage}
        alt="Team reviewing workforce analytics"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-fade opacity-60" />
      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 text-center lg:px-8">
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="eyebrow"
        >
          AI Workforce Skills & Talent Intelligence
        </motion.p>
        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-5xl font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-wide text-gold sm:text-7xl lg:text-8xl"
        >
          Unlock the Intelligence Behind Your Workforce
        </motion.h1>
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg"
        >
          Understand your organization's skills, uncover capability gaps, and make smarter talent
          decisions with AI powered skills intelligence and workforce analytics.
        </motion.p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/product"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Explore the Platform
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-full border border-primary/50 bg-background/40 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-primary-glow backdrop-blur-sm transition-colors hover:bg-primary/10"
          >
            Request a Demo
          </button>
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="panel mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 rounded-2xl p-6 text-left sm:grid-cols-[1fr_1.4fr]"
        >
          <div>
            <p className="eyebrow">Capability coverage</p>
            <p className="mt-2 font-display text-5xl font-bold text-primary-glow">78%</p>
            <p className="text-xs text-muted-foreground">Illustrative dashboard preview</p>
          </div>
          <div className="flex h-24 items-end gap-3">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t bg-gold"
                initial={reduce ? false : { height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

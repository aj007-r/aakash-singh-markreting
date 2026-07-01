"use client";

import { motion } from "framer-motion";
import { Target, Brain, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Target,
    title: "Outcome-obsessed",
    desc: "Every recommendation is tied to a revenue number, not a vanity metric.",
  },
  {
    icon: Brain,
    title: "AI-first operator",
    desc: "I build and run the AI systems myself — not slideware from a deck.",
  },
  {
    icon: TrendingUp,
    title: "Built to compound",
    desc: "Systems and playbooks that keep working long after the engagement ends.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-max grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl bg-brand-gradient relative overflow-hidden shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
            <div className="absolute bottom-0 inset-x-0 p-8 glass-strong m-4 rounded-2xl">
              <p className="font-display font-bold text-2xl text-white">Aakash Singh</p>
              <p className="text-white/80 text-sm">Founder &amp; Growth Strategist</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 glass rounded-2xl px-5 py-4 shadow-glass hidden sm:block">
            <p className="font-display font-bold text-2xl text-brand-blue dark:text-brand-cyan">9+ yrs</p>
            <p className="text-xs text-brand-ink/60 dark:text-slate-400">In growth &amp; performance</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-4">About</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-6">
            A strategist and operator, not a slide-deck agency.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300 leading-relaxed mb-5">
            I&apos;ve spent the last nine years inside growth teams and boardrooms,
            turning marketing spend into predictable pipeline for SaaS,
            eCommerce, and finance brands. Today I work with a select group of
            founders as a fractional CMO and growth strategist — combining
            AI-driven systems with the strategic judgment that only comes from
            running campaigns myself.
          </p>
          <p className="text-brand-ink/70 dark:text-slate-300 leading-relaxed mb-8">
            No junior account managers. No black-box reporting. Just a direct
            line to the person accountable for your growth number.
          </p>

          <div className="grid sm:grid-cols-3 gap-5">
            {pillars.map((p) => (
              <div key={p.title} className="glass rounded-2xl p-5 card-hover">
                <p.icon className="text-brand-blue dark:text-brand-cyan mb-3" size={22} />
                <p className="font-semibold text-sm mb-1">{p.title}</p>
                <p className="text-xs text-brand-ink/60 dark:text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section-pad bg-white/40 dark:bg-white/[0.02]">
      <div className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="eyebrow justify-center mb-4">Services</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            Full-stack growth, delivered by one accountable operator.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300">
            Pick a single engagement or a fully integrated growth partnership —
            every service is built on the same AI-driven, revenue-first
            methodology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass rounded-3xl p-7 card-hover group flex flex-col"
            >
              <span className="text-xs font-mono text-brand-blue dark:text-brand-cyan mb-4">
                0{i + 1}
              </span>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-brand-ink/65 dark:text-slate-400 leading-relaxed mb-5 flex-1">
                {s.desc}
              </p>
              <ul className="space-y-2 mb-6">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs text-brand-ink/70 dark:text-slate-300">
                    <Check size={14} className="text-brand-cyan shrink-0" /> {p}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue dark:text-brand-cyan group-hover:gap-2.5 transition-all"
              >
                Learn more <ArrowUpRight size={15} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

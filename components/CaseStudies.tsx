"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-pad">
      <div className="container-max">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">Case Studies</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            The story behind the numbers.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300">
            A closer look at the challenges, decisions, and systems behind
            three flagship engagements.
          </p>
        </div>

        <div className="space-y-6">
          {caseStudies.map((c, i) => (
            <motion.div
              key={c.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass rounded-3xl p-8 lg:p-10 grid lg:grid-cols-[1fr_1.3fr_auto] gap-8 items-start"
            >
              <div>
                <p className="eyebrow mb-2">{c.industry}</p>
                <h3 className="font-display font-bold text-2xl">{c.client}</h3>
              </div>

              <div className="space-y-4 text-sm text-brand-ink/70 dark:text-slate-300 leading-relaxed">
                <p>
                  <span className="font-semibold text-brand-ink dark:text-white">Challenge — </span>
                  {c.challenge}
                </p>
                <p>
                  <span className="font-semibold text-brand-ink dark:text-white">Approach — </span>
                  {c.approach}
                </p>
                <p>
                  <span className="font-semibold text-brand-ink dark:text-white">Result — </span>
                  {c.result}
                </p>
              </div>

              <div className="flex lg:flex-col gap-4 lg:min-w-[140px]">
                {c.metrics.map((m) => (
                  <div key={m.label} className="text-left">
                    <p className="font-display font-bold text-xl text-gradient">{m.value}</p>
                    <p className="text-xs text-brand-ink/60 dark:text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

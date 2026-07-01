"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section className="section-pad bg-white/40 dark:bg-white/[0.02]">
      <div className="container-max grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="eyebrow mb-4">Core Expertise</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            Depth across the full growth stack.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300 leading-relaxed">
            Nine years of hands-on execution across strategy, paid media,
            automation, and brand — sharpened by daily use of the latest AI
            tooling.
          </p>
        </div>

        <div className="space-y-6">
          {skills.map((s, i) => (
            <div key={s.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">{s.name}</span>
                <span className="text-brand-ink/60 dark:text-slate-400">{s.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-brand-ink/10 dark:bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.08, ease: "easeOut" }}
                  className="h-full rounded-full bg-brand-gradient"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

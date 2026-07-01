"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="section-pad">
      <div className="container-max">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-4">The Process</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-4">
            A four-stage system, run in weekly cycles.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300">
            Every engagement follows the same disciplined sequence — the
            specific tactics change, the operating rhythm never does.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-ink/15 dark:via-white/15 to-transparent" />
          <div className="grid lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                <div className="w-11 h-11 rounded-full bg-brand-gradient flex items-center justify-center text-white font-display font-bold text-sm mb-6 relative z-10">
                  {i + 1}
                </div>
                <p className="eyebrow mb-2">{p.step}</p>
                <h3 className="font-display font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-brand-ink/65 dark:text-slate-400 leading-relaxed">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

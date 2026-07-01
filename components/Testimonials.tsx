"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="eyebrow justify-center mb-4">Testimonials</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            What founders and CMOs say.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.12 }}
              className="glass rounded-3xl p-8 card-hover relative"
            >
              <Quote className="text-brand-blue/30 dark:text-brand-cyan/30 mb-4" size={32} />
              <p className="text-brand-ink/80 dark:text-slate-200 leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xs font-semibold">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-brand-ink/60 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

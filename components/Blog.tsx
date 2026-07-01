"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

export default function Blog() {
  return (
    <section id="blog" className="section-pad bg-white/40 dark:bg-white/[0.02]">
      <div className="container-max">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Insights</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">
              Latest thinking on AI &amp; growth.
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((b, i) => (
            <motion.a
              href="#"
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-3xl p-7 card-hover flex flex-col group"
            >
              <span className="eyebrow mb-4">{b.tag}</span>
              <h3 className="font-display font-semibold text-lg mb-3 leading-snug">
                {b.title}
              </h3>
              <p className="text-sm text-brand-ink/65 dark:text-slate-400 leading-relaxed mb-6 flex-1">
                {b.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-brand-ink/50 dark:text-slate-500">
                <span>{b.time}</span>
                <ArrowUpRight size={16} className="text-brand-blue dark:text-brand-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

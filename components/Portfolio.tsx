"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/lib/data";

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-pad bg-white/40 dark:bg-white/[0.02]">
      <div className="container-max">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="eyebrow mb-4">Selected Work</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">
              Brands I&apos;ve helped scale.
            </h2>
          </div>
          <a href="#contact" className="btn-secondary">
            Start your project <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative rounded-3xl overflow-hidden card-hover"
            >
              <div className={`aspect-[4/3] bg-gradient-to-br ${p.color} relative`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.25),transparent_50%)]" />
                <div className="absolute inset-0 flex items-end p-6">
                  <div className="glass-strong rounded-2xl p-5 w-full">
                    <p className="text-xs uppercase tracking-wide text-white/70 mb-1">{p.tag}</p>
                    <p className="font-display font-semibold text-white mb-1">{p.name}</p>
                    <p className="text-sm text-white/90">{p.result}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

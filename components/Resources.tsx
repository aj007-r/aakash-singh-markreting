"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { resources } from "@/lib/data";

export default function Resources() {
  return (
    <section id="resources" className="section-pad">
      <div className="container-max">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-4">Free Resources</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            Frameworks I actually use with clients.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {resources.map((r, i) => (
            <motion.a
              href="#newsletter"
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 card-hover flex flex-col gap-4"
            >
              <span className="w-11 h-11 rounded-xl bg-brand-gradient flex items-center justify-center text-white">
                <Download size={18} />
              </span>
              <div>
                <p className="font-semibold text-sm mb-1">{r.title}</p>
                <p className="text-xs text-brand-ink/55 dark:text-slate-400">{r.type}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

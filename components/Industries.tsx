"use client";

import { motion } from "framer-motion";
import { industries } from "@/lib/data";

export default function Industries() {
  return (
    <section className="section-pad">
      <div className="container-max">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-4">Industries</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">
            Playbooks built for your category.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="glass rounded-2xl px-5 py-6 card-hover"
            >
              <p className="font-display font-semibold">{ind}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

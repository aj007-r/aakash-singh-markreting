"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="newsletter" className="px-6 sm:px-10 lg:px-20 pb-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="container-max rounded-[2rem] bg-brand-ink dark:bg-white/5 relative overflow-hidden px-8 py-14 lg:px-16 lg:py-16"
      >
        <div className="absolute inset-0 bg-brand-radial opacity-60" />
        <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <div>
            <span className="w-12 h-12 rounded-2xl bg-brand-gradient flex items-center justify-center mb-5">
              <Mail size={20} className="text-white" />
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
              The Growth Signal — one email, twice a month.
            </h2>
            <p className="text-white/60 text-sm max-w-md">
              AI marketing systems, growth teardowns, and frameworks I don&apos;t
              publish anywhere else.
            </p>
          </div>

          {submitted ? (
            <p className="text-brand-cyan font-semibold">You&apos;re subscribed — welcome aboard.</p>
          ) : (
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="flex-1 rounded-full bg-white/10 border border-white/15 px-5 py-3.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-brand-cyan"
              />
              <button type="submit" className="btn-primary !bg-white !text-brand-ink !shadow-none whitespace-nowrap">
                Subscribe <ArrowUpRight size={16} />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { site } from "@/lib/data";

export default function Hero() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    let ctx: any;
    (async () => {
      const gsap = (await import("gsap")).default;
      const el = pathRef.current;
      if (!el) return;
      const length = el.getTotalLength();
      gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
      ctx = gsap.to(el, {
        strokeDashoffset: 0,
        duration: 2.4,
        delay: 0.6,
        ease: "power2.out",
      });
    })();
    return () => ctx?.kill?.();
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 lg:pt-52 lg:pb-32">
      <div className="absolute inset-0 bg-brand-radial pointer-events-none" />
      <div className="absolute inset-0 bg-grid-lines bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)] pointer-events-none" />

      <div className="container-max relative px-6 sm:px-10 lg:px-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            <Sparkles size={14} /> AI-Powered Marketing Consultant
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-[2.6rem] sm:text-6xl lg:text-[4.2rem] leading-[1.05] tracking-tight"
          >
            Growth strategy for founders who refuse to{" "}
            <span className="text-gradient">plateau.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 text-lg text-brand-ink/70 dark:text-slate-300 max-w-xl leading-relaxed"
          >
            I&apos;m Aakash Singh — I build AI-driven growth systems that turn
            marketing from a cost center into your most predictable revenue
            engine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book a Strategy Call <ArrowUpRight size={18} />
            </a>
            <a href="#portfolio" className="btn-secondary">
              View Case Studies
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-6 text-sm text-brand-ink/60 dark:text-slate-400"
          >
            <div className="flex -space-x-3">
              {["OS", "AB", "ZF", "KL"].map((i) => (
                <span
                  key={i}
                  className="w-9 h-9 rounded-full bg-brand-gradient border-2 border-brand-mist dark:border-[#0B1120] flex items-center justify-center text-[10px] font-semibold text-white"
                >
                  {i}
                </span>
              ))}
            </div>
            <p>Trusted by 120+ growth-stage brands worldwide</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="glass-strong rounded-3xl p-8 shadow-glass relative overflow-hidden">
            <p className="eyebrow mb-1">Revenue Growth</p>
            <p className="font-display text-3xl font-bold mb-6">+184% in 6 months</p>
            <svg viewBox="0 0 320 140" className="w-full h-40">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
                <linearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,120 L45,105 L90,110 L135,75 L180,80 L225,40 L270,35 L320,10 L320,140 L0,140 Z"
                fill="url(#fillGrad)"
              />
              <path
                ref={pathRef}
                d="M0,120 L45,105 L90,110 L135,75 L180,80 L225,40 L270,35 L320,10"
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-brand-ink/10 dark:border-white/10">
              {[
                { k: "ROAS", v: "3.2x" },
                { k: "CAC", v: "-41%" },
                { k: "Pipeline", v: "+184%" },
              ].map((s) => (
                <div key={s.k}>
                  <p className="font-display font-bold text-lg">{s.v}</p>
                  <p className="text-xs text-brand-ink/60 dark:text-slate-400">{s.k}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-6 glass rounded-2xl px-4 py-3 shadow-glass hidden sm:block"
          >
            <p className="text-xs text-brand-ink/60 dark:text-slate-400">AI Score</p>
            <p className="font-display font-bold text-brand-blue dark:text-brand-cyan">98/100</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

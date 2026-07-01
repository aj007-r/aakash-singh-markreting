"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Calendar, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/data";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-pad">
      <div className="container-max grid lg:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-4">Get In Touch</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mb-5">
            Let&apos;s build your growth engine.
          </h2>
          <p className="text-brand-ink/70 dark:text-slate-300 leading-relaxed mb-8 max-w-md">
            Tell me about your goals and I&apos;ll respond within one business day
            — or skip the form and book a strategy call directly.
          </p>

          <div className="space-y-4 mb-8">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-sm group">
              <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
                <Mail size={16} className="text-brand-blue dark:text-brand-cyan" />
              </span>
              <span className="group-hover:text-brand-blue dark:group-hover:text-brand-cyan transition-colors">
                {site.email}
              </span>
            </a>
            <a href={`mailto:${site.supportEmail}`} className="flex items-center gap-3 text-sm group">
              <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
                <Mail size={16} className="text-brand-blue dark:text-brand-cyan" />
              </span>
              <span className="group-hover:text-brand-blue dark:group-hover:text-brand-cyan transition-colors">
                {site.supportEmail}
              </span>
            </a>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-10 h-10 rounded-full glass flex items-center justify-center">
                <MapPin size={16} className="text-brand-blue dark:text-brand-cyan" />
              </span>
              <span>{site.url.replace("https://", "")}</span>
            </div>
          </div>

          <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Calendar size={18} /> Book a Strategy Call <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-strong rounded-3xl p-8 shadow-glass"
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
              <CheckCircle2 size={42} className="text-brand-cyan" />
              <p className="font-display font-semibold text-lg">Message sent</p>
              <p className="text-sm text-brand-ink/60 dark:text-slate-400">
                Thanks for reaching out — I&apos;ll reply within one business day.
              </p>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wide text-brand-ink/60 dark:text-slate-400">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    className="mt-2 w-full rounded-xl border border-brand-ink/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-blue"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide text-brand-ink/60 dark:text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    className="mt-2 w-full rounded-xl border border-brand-ink/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-blue"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="text-xs font-semibold uppercase tracking-wide text-brand-ink/60 dark:text-slate-400">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  className="mt-2 w-full rounded-xl border border-brand-ink/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-blue"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wide text-brand-ink/60 dark:text-slate-400">
                  What are you looking to grow?
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-brand-ink/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-4 py-3 text-sm outline-none focus:border-brand-blue resize-none"
                  placeholder="Tell me about your goals, budget, and timeline..."
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Send Message <ArrowUpRight size={18} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

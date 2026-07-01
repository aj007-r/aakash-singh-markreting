import { trustLogos } from "@/lib/data";

export default function TrustBar() {
  const loop = [...trustLogos, ...trustLogos];
  return (
    <section className="py-10 border-y border-brand-ink/5 dark:border-white/5 overflow-hidden">
      <p className="text-center text-xs uppercase tracking-[0.25em] text-brand-ink/50 dark:text-slate-500 mb-6">
        Trusted by ambitious brands across 4 continents
      </p>
      <div className="relative">
        <div className="flex gap-16 animate-marquee w-max">
          {loop.map((name, i) => (
            <span
              key={i}
              className="font-display font-semibold text-xl text-brand-ink/30 dark:text-slate-600 whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-mist dark:from-[#0B1120] to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-mist dark:from-[#0B1120] to-transparent" />
      </div>
    </section>
  );
}

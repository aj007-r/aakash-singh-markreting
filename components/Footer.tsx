import { Linkedin, Twitter, Instagram, ArrowUpRight } from "lucide-react";
import { navLinks, site, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 sm:px-10 lg:px-20 border-t border-brand-ink/10 dark:border-white/10">
      <div className="container-max">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 pb-14">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display font-bold text-lg mb-4">
              <span className="w-8 h-8 rounded-full bg-brand-gradient flex items-center justify-center text-white text-sm">
                AS
              </span>
              Aakash Singh
            </a>
            <p className="text-sm text-brand-ink/60 dark:text-slate-400 max-w-xs leading-relaxed mb-6">
              AI-powered marketing consultant and growth strategist helping
              ambitious founders build predictable revenue engines.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: site.linkedin },
                { icon: Twitter, href: site.twitter },
                { icon: Instagram, href: site.instagram },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4">Navigate</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-brand-ink/60 dark:text-slate-400 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4">Services</p>
            <ul className="space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-brand-ink/60 dark:text-slate-400 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-sm mb-4">Contact</p>
            <ul className="space-y-3 text-sm text-brand-ink/60 dark:text-slate-400">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.supportEmail}`} className="hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                  {site.supportEmail}
                </a>
              </li>
              <li>{site.url.replace("https://", "")}</li>
            </ul>
            <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5 !py-2.5 !px-5 text-sm">
              Book a Call <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-ink/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-ink/50 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Aakash Singh. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

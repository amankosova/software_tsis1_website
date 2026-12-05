import { Linkedin, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { LINKEDIN_URL } from '@/content';
import { useLang } from '@/i18n';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-royal-800/50 bg-gradient-to-b from-royal-950 via-royal-900 to-royal-950 text-royal-100"
    >
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[50rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" aria-hidden="true" />
      <div className="section-shell relative py-16 sm:py-20">
        <Reveal>
          <div className="text-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300/80">
              $ contact --info
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.footer.contact}
            </h2>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 px-6 py-3 text-sm font-bold text-royal-950 shadow-glow transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              {t.footer.linkedinLabel}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 flex max-w-2xl items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-sky-300" aria-hidden="true" />
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-300/90">
                {t.footer.privacyTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-royal-200/80">{t.footer.privacy}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 border-t border-white/10 pt-6 text-center font-mono text-xs text-royal-300/70">
          <p>
            © {year} {t.hero.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

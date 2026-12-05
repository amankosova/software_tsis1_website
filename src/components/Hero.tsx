import { GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import SmartImage from '@/components/SmartImage';
import { useLang } from '@/i18n';

export default function Hero() {
  const { t } = useLang();

  return (
    <section id="home" className="section-shell flex min-h-screen flex-col justify-center pb-16 pt-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-royal-100 bg-white/80 px-3 py-1 text-xs font-semibold text-royal-700 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
                </span>
                {t.hero.status}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {t.hero.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
              <span className="rounded-md border border-royal-100 bg-white/80 px-2.5 py-1 text-royal-700">
                $ whoami
              </span>
              <span className="rounded-md bg-gradient-to-r from-royal-700 to-sky-600 px-2.5 py-1 text-white shadow-sm">
                {t.hero.role}
              </span>
            </div>

            <p className="mt-6 max-w-xl leading-relaxed text-slate-600">{t.hero.bio}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{t.hero.bio2}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {t.hero.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-royal-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-royal-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-soft"
                >
                  <Sparkles className="h-3 w-3 text-sky-500" aria-hidden="true" />
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-royal-700 to-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                {t.hero.cta}
              </a>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-royal-700">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Almaty, KZ
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mx-auto w-full max-w-sm">
            <div className="relative rounded-3xl border border-royal-100 bg-white/80 p-3 shadow-soft backdrop-blur-sm transition-shadow hover:shadow-lift">
              <SmartImage
                src="/avatar.jpg"
                alt={t.hero.photoAlt}
                fallback={t.hero.initials}
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-royal-100 bg-white px-4 py-2 text-xs font-semibold text-royal-800 shadow-soft">
                <GraduationCap className="h-4 w-4 text-royal-600" aria-hidden="true" />
                {t.hero.role}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

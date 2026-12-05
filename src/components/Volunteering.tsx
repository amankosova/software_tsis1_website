import { CheckCircle2, Megaphone } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import SmartImage from '@/components/SmartImage';
import { useLang } from '@/i18n';

export default function Volunteering() {
  const { t } = useLang();

  return (
    <Section id="volunteering" tone="tinted">
      <SectionHeading
        eyebrow="$ open ./community"
        title={t.volunteering.title}
        subtitle={t.volunteering.subtitle}
      />

      <Reveal>
        <div className="mt-12 overflow-hidden rounded-3xl border border-royal-100 bg-white/80 shadow-soft backdrop-blur-sm">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-64 lg:min-h-full">
              <SmartImage
                src="/tour.jpg"
                alt={t.volunteering.photoAlt}
                fallback="KBTU"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-royal-700">
                <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
                {t.volunteering.heading}
              </span>
              <p className="mt-5 leading-relaxed text-slate-600">{t.volunteering.body}</p>
              <ul className="mt-6 space-y-3">
                {t.volunteering.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

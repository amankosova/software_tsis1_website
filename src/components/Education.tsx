import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import SmartImage from '@/components/SmartImage';
import { useLang } from '@/i18n';

export default function Education() {
  const { t } = useLang();

  return (
    <Section id="education">
      <SectionHeading
        eyebrow="$ cat education.log"
        title={t.education.title}
        subtitle={t.education.subtitle}
      />

      <div className="relative mx-auto mt-14 max-w-3xl">
        <div
          className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-royal-500 via-sky-400 to-cyan-400 sm:left-1/2"
          aria-hidden="true"
        />
        <ol className="space-y-14">
          {t.education.items.map((item, i) => (
            <li key={item.period} className="relative">
              <Reveal delay={i * 120}>
                <div className={`relative flex ${i % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                  <span
                    className="absolute left-4 top-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-royal-600 to-sky-500 shadow-sm sm:left-1/2"
                    aria-hidden="true"
                  />

                  <div className="ml-10 w-full sm:ml-0 sm:w-1/2 sm:px-8">
                    <article className="overflow-hidden rounded-2xl border border-royal-100 bg-white/80 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                      <div
                        className={`grid gap-0.5 p-1 ${
                          item.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {item.images.map((img) => (
                          <SmartImage
                            key={img.src}
                            src={img.src}
                            alt={img.alt}
                            fallback={item.period.slice(0, 4)}
                            className="h-36 w-full rounded-xl object-cover shadow-sm"
                          />
                        ))}
                      </div>
                      <div className="p-6">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-royal-700">
                          {item.period}
                        </span>
                        <h3 className="mt-2 text-base font-semibold leading-snug text-slate-900">
                          {item.school}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                        {item.note ? (
                          <p className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm leading-relaxed text-royal-900">
                            {item.note}
                          </p>
                        ) : null}
                      </div>
                    </article>
                  </div>

                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

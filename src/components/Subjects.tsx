import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { useLang } from '@/i18n';

export default function Subjects() {
  const { t } = useLang();
  const accents = [
    'from-royal-600 to-sky-500',
    'from-sky-500 to-cyan-400',
    'from-royal-700 to-royal-500',
  ];

  return (
    <Section id="subjects">
      <SectionHeading
        eyebrow="$ make study"
        title={t.subjects.title}
        subtitle={t.subjects.subtitle}
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.subjects.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 120}>
            <article className="group h-full rounded-2xl border border-royal-100 bg-white/80 p-7 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-lift">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${accents[i]} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}
              >
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

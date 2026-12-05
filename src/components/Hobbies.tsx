import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import SmartImage from '@/components/SmartImage';
import { useLang } from '@/i18n';

const accents = [
  'from-royal-600 to-sky-500',
  'from-sky-500 to-cyan-400',
  'from-royal-500 to-sky-400',
];

export default function Hobbies() {
  const { t } = useLang();

  return (
    <Section id="hobbies" tone="tinted">
      <SectionHeading
        eyebrow="$ ls ~/life"
        title={t.hobbies.title}
        subtitle={t.hobbies.subtitle}
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Reveal className="sm:col-span-2 lg:row-span-3">
          <div className="h-full overflow-hidden rounded-2xl border border-royal-100 bg-white/80 p-2 shadow-soft backdrop-blur-sm transition-shadow hover:shadow-lift">
            <SmartImage
              src="/hobby.jpg"
              alt={t.hobbies.photoAlt}
              fallback="~"
              className="h-full min-h-64 w-full rounded-xl object-cover"
            />
          </div>
        </Reveal>

        {t.hobbies.items.map((item, i) => (
          <Reveal key={item.title} delay={(i + 1) * 120}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-royal-100 bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${accents[i]} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-4">
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

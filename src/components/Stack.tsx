import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { useLang } from '@/i18n';

const accents = [
  'from-royal-600 to-sky-500',
  'from-sky-500 to-cyan-400',
  'from-royal-700 to-royal-500',
];

export default function Stack() {
  const { t } = useLang();

  return (
    <Section id="stack" tone="tinted">
      <SectionHeading eyebrow="$ ls ./stack" title={t.stack.title} subtitle={t.stack.subtitle} />

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {t.stack.categories.map((cat, i) => (
          <Reveal key={cat.title} delay={i * 120}>
            <article className="h-full rounded-2xl border border-royal-100 bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accents[i]} text-white shadow-sm`}
                >
                  <cat.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-slate-900">{cat.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-royal-100 bg-royal-50/70 px-2.5 py-1 font-mono text-xs font-medium text-royal-800 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-royal-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

import { Server, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { useLang } from '@/i18n';

export default function Plans() {
  const { t } = useLang();
  const plans = [
    {
      icon: Server,
      title: t.plans.workTitle,
      desc: t.plans.workDesc,
      accent: 'from-royal-600 to-sky-500',
    },
    {
      icon: GraduationCap,
      title: t.plans.teachTitle,
      desc: t.plans.teachDesc,
      accent: 'from-sky-500 to-cyan-400',
    },
  ];

  return (
    <Section id="plans">
      <SectionHeading eyebrow="$ cat plans.md" title={t.plans.title} subtitle={t.plans.subtitle} />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {plans.map((plan, i) => (
          <Reveal key={plan.title} delay={i * 140}>
            <article className="flex h-full items-start gap-5 rounded-2xl border border-royal-100 bg-white/80 p-7 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${plan.accent} text-white shadow-sm`}
              >
                <plan.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-slate-900">{plan.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{plan.desc}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

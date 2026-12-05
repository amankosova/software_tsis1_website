import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal>
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-royal-100 bg-white/80 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-royal-700 shadow-sm">
          {eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-3 leading-relaxed text-slate-600">{subtitle}</p>
        ) : null}
      </div>
    </Reveal>
  );
}

export function Section({
  id,
  children,
  tone = 'plain',
}: {
  id: string;
  children: ReactNode;
  tone?: 'plain' | 'tinted';
}) {
  return (
    <section
      id={id}
      className={tone === 'tinted' ? 'bg-royal-50/50 py-20 sm:py-24' : 'py-20 sm:py-24'}
    >
      <div className="section-shell">{children}</div>
    </section>
  );
}

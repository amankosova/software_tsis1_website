import { FolderGit2, UserRoundCheck } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Section, SectionHeading } from '@/components/Section';
import { useLang } from '@/i18n';

const accents = [
  'from-royal-600 to-sky-500',
  'from-sky-500 to-cyan-400',
  'from-royal-700 to-royal-500',
];

export default function Projects() {
  const { t } = useLang();

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="$ git log --featured"
        title={t.projects.title}
        subtitle={t.projects.subtitle}
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {t.projects.items.map((project, i) => (
          <Reveal key={project.title} delay={i * 120}>
            <article className="group flex h-full flex-col rounded-2xl border border-royal-100 bg-white/80 p-6 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300 hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accents[i]} text-white shadow-sm`}
                >
                  <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-royal-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{project.desc}</p>

              <div className="mt-5 flex items-start gap-2 rounded-xl border border-royal-100 bg-royal-50/60 px-3.5 py-2.5">
                <UserRoundCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-royal-600"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-royal-800">{project.role}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-royal-100 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-royal-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

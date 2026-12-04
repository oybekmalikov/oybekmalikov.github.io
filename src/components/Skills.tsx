import { skillGroups } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

export function Skills() {
  return (
    <Section id="skills" className="border-y border-ink-900/60 bg-ink-950/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Core Focus"
          title="Architecture, logic, and intelligence."
          description="The systems I design and the foundations I rely on — spanning scalable web architecture, classical ML, deep learning, and end-to-end deployment."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 100}>
              <div className="card-surface flex h-full flex-col p-6 md:p-7">
                <div>
                  <span className="font-mono text-xs text-clay-400/70">
                    {group.domain}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-ink-50">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-400">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-6 divide-y divide-ink-800/60 border-t border-ink-800/60 pt-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="group/item py-3 last:pb-0">
                      <div className="text-sm font-medium text-ink-100 transition-colors group-hover/item:text-clay-200">
                        {skill.name}
                      </div>
                      {skill.note && (
                        <div className="mt-0.5 font-mono text-[11px] text-ink-400">
                          {skill.note}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

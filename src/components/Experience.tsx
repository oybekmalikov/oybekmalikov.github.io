import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { experience } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

export function Experience() {
  return (
    <Section id="experience" className="border-y border-ink-900/60 bg-ink-950/40">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Trajectory"
          title="Experience & education, in order."
          description="Hands-on production engineering, enterprise systems delivery, and academic foundations in Artificial Intelligence."
        />

        <div className="mt-14 relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-clay-500/40 via-ink-700 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experience.map((item, i) => {
              const isWork = item.type === 'Work';
              const left = i % 2 === 0;
              return (
                <Reveal key={`${item.org}-${i}`} delay={i * 80}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      left ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Node */}
                    <div className="relative z-10 flex shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                          isWork
                            ? 'border-clay-500/50 bg-ink-900 text-clay-300'
                            : 'border-sage-500/50 bg-ink-900 text-sage-300'
                        }`}
                      >
                        {isWork ? (
                          <Briefcase className="h-3.5 w-3.5" />
                        ) : (
                          <GraduationCap className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex-1 md:w-[calc(50%-2.5rem)] md:flex-none ${
                        left ? 'md:pr-12 md:text-right' : 'md:pl-12'
                      }`}
                    >
                      <div className="card-surface p-5 md:p-6">
                        <div
                          className={`flex items-center gap-2 ${
                            left ? 'md:justify-end' : ''
                          }`}
                        >
                          <span className="font-mono text-[11px] text-clay-300/80">
                            {item.period}
                          </span>
                        </div>
                        <h3 className="mt-2 font-serif text-lg font-medium text-ink-50">
                          {item.role}
                        </h3>
                        <div
                          className={`mt-1 flex items-center gap-2 text-sm text-ink-400 ${
                            left ? 'md:justify-end' : ''
                          }`}
                        >
                          <span className="text-clay-300">{item.org}</span>
                          <span className="text-ink-700">·</span>
                          <span className="flex items-center gap-1 text-xs text-ink-500">
                            <MapPin className="h-3 w-3" />
                            {item.location}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-ink-400 text-pretty">
                          {item.description}
                        </p>
                        <ul className={`mt-4 space-y-2 ${left ? 'md:text-right' : ''}`}>
                          {item.highlights.map((h, hi) => (
                            <li
                              key={hi}
                              className={`flex gap-2 text-sm text-ink-300 ${
                                left ? 'md:flex-row-reverse' : ''
                              }`}
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-clay-400/60" />
                              <span className="leading-relaxed">{h}</span>
                            </li>
                          ))}
                        </ul>
                        {item.stack && (
                          <div
                            className={`mt-4 flex flex-wrap gap-1.5 ${
                              left ? 'md:justify-end' : ''
                            }`}
                          >
                            {item.stack.map((s) => (
                              <span
                                key={s}
                                className="rounded-md border border-ink-800 bg-ink-900/50 px-2 py-0.5 font-mono text-[10px] text-ink-500"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { awards, type Award as AwardType } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

const typeMeta: Record<
  AwardType['type'],
  { icon: typeof Award; color: string; ring: string }
> = {
  Award: { icon: Trophy, color: 'text-clay-300', ring: 'border-clay-500/30 bg-clay-500/5' },
  Certification: {
    icon: BadgeCheck,
    color: 'text-sage-300',
    ring: 'border-sage-500/30 bg-sage-500/5',
  },
  Competition: {
    icon: Award,
    color: 'text-accent-300',
    ring: 'border-accent-500/30 bg-accent-500/5',
  },
};

export function Achievements() {
  return (
    <Section id="awards">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & professional programs."
          description="Validated expertise across full-stack engineering, algorithms, applied AI, and deep learning."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {awards.map((item, i) => {
            const meta = typeMeta[item.type];
            const Icon = meta.icon;
            return (
              <Reveal key={item.title} delay={i * 70}>
                <div className="card-surface group h-full p-6">
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${meta.ring} ${meta.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm text-ink-500">{item.year}</span>
                  </div>
                  <div className="mt-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      {item.type}
                    </span>
                    <h3 className="mt-2 text-base font-medium leading-snug text-ink-50 text-pretty">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-clay-300/90">{item.issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-400 text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

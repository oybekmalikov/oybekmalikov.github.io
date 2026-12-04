import { ArrowUpRight, FileText, Mic, PencilLine } from 'lucide-react';
import { publications, type Publication } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

const typeIcon: Record<Publication['type'], typeof FileText> = {
  Paper: FileText,
  Article: PencilLine,
  Talk: Mic,
};

export function Publications() {
  return (
    <Section id="writing" className="border-y border-ink-900/60 bg-ink-950/40">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Writing & research"
          title="Publications, articles, and talks."
          description="I write to clarify my own thinking. If it helps someone else avoid the same detour, even better."
        />

        <div className="mt-12 divide-y divide-ink-800/70">
          {publications.map((pub, i) => {
            const Icon = typeIcon[pub.type];
            return (
              <Reveal key={pub.title} delay={i * 70}>
                <article className="group flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-8">
                  <div className="flex items-center gap-3 md:w-44 md:shrink-0">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-700 bg-ink-900 text-clay-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                        {pub.type}
                      </div>
                      <div className="text-xs text-ink-400">{pub.year}</div>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-serif text-lg font-medium text-ink-50 transition-colors group-hover:text-clay-200 text-pretty">
                      {pub.title}
                    </h3>
                    <p className="mt-1 text-sm text-clay-300/80">{pub.venue}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 text-pretty">
                      {pub.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 md:shrink-0">
                    {pub.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-ink-700 bg-ink-900/40 px-3 py-1.5 text-xs text-ink-300 transition-all hover:border-clay-500/40 hover:text-clay-300"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

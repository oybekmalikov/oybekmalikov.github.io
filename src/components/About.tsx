import { Reveal, Section } from './primitives';
import { about } from '@/data/portfolio';

export function About() {
	return (
		<Section id="about">
			<div className="container-wide">
				<div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-16">
					<div>
						<Reveal>
							<span className="eyebrow">
								<span className="h-1 w-1 rounded-full bg-clay-400" />
								{about.eyebrow}
							</span>
						</Reveal>
						<Reveal delay={80}>
							<h2 className="mt-4 font-serif text-3xl md:text-4xl font-medium tracking-tightish text-ink-50 text-balance">
								{about.title}
							</h2>
						</Reveal>
						<div className="mt-6 space-y-4 text-ink-300 leading-relaxed text-pretty">
							{about.paragraphs.map((paragraph, index) => (
								<Reveal key={index} delay={120 + index * 60}>
									<p>{paragraph}</p>
								</Reveal>
							))}
						</div>
					</div>

					<div>
						<Reveal delay={160}>
							<div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-800 bg-ink-800">
								{about.stats.map(s => (
									<div key={s.label} className="bg-ink-900/80 p-6 transition-colors hover:bg-ink-850">
										<div className="font-serif text-3xl font-medium text-gradient-clay">{s.value}</div>
										<div className="mt-1 text-xs text-ink-400">{s.label}</div>
									</div>
								))}
							</div>
						</Reveal>
					</div>
				</div>
			</div>
		</Section>
	);
}

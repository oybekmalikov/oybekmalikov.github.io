import { useState } from 'react';
import { ArrowUpRight, Github, ChevronRight } from 'lucide-react';
import { projects, type Project } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

const statusStyles: Record<Project['status'], string> = {
	Production: 'bg-sage-500/15 text-sage-300 border-sage-500/30',
	Research: 'bg-accent-500/15 text-accent-300 border-accent-500/30',
	'Open Source': 'bg-clay-500/15 text-clay-300 border-clay-500/30',
	Archived: 'bg-ink-700/40 text-ink-400 border-ink-700',
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
	const isFeatured = project.featured;
	return (
		<Reveal delay={index * 80} className={isFeatured ? 'md:col-span-2' : ''}>
			<article className={`card-surface group relative flex h-full flex-col overflow-hidden p-6 md:p-8 ${isFeatured ? 'md:flex-row md:gap-10' : ''}`}>
				{/* Subtle glow on hover */}
				<div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-clay-500/0 blur-3xl transition-all duration-700 group-hover:bg-clay-500/[0.06]" />

				<div className={`relative flex-1 ${isFeatured ? 'md:max-w-md' : ''}`}>
					<div className="flex flex-wrap items-center gap-2">
						<span className="font-mono text-[11px] uppercase tracking-wider text-clay-300/80">{project.category}</span>
						<span className="text-ink-700">/</span>
						<span className="font-mono text-[11px] text-ink-500">{project.year}</span>
						<span className={`ml-auto rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${statusStyles[project.status]}`}>
							{project.status}
						</span>
					</div>

					<h3 className="mt-4 font-serif text-xl font-medium text-ink-50 md:text-2xl">{project.name}</h3>
					<p className="mt-3 text-sm leading-relaxed text-ink-300 text-pretty">{project.summary}</p>

					{isFeatured && (
						<div className="mt-5 rounded-xl border border-ink-800 bg-ink-950/60 p-4">
							<div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">The problem</div>
							<p className="mt-1.5 text-sm leading-relaxed text-ink-400 text-pretty">{project.problem}</p>
						</div>
					)}

					<div className="mt-5 flex flex-wrap gap-1.5">
						{project.stack.map(tech => (
							<span key={tech} className="rounded-md border border-ink-800 bg-ink-900/50 px-2 py-1 font-mono text-[10px] text-ink-400">
								{tech}
							</span>
						))}
					</div>
				</div>

				<div className={`relative mt-6 ${isFeatured ? 'md:mt-0 md:w-56' : ''}`}>
					<div className="grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-3">
						{project.metrics.map(m => (
							<div key={m.label} className="rounded-lg border border-ink-800 bg-ink-950/50 p-3 text-center md:text-left">
								<div className="font-serif text-lg font-medium text-gradient-clay md:text-2xl">{m.value}</div>
								<div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-ink-500 md:text-[10px]">{m.label}</div>
							</div>
						))}
					</div>

					<div className="mt-5 flex items-center gap-3">
						{project.github && (
							<a
								href={project.github}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1.5 text-sm text-ink-300 transition-colors hover:text-clay-300"
							>
								<Github className="h-4 w-4" />
								Code
							</a>
						)}
						{project.demo && (
							<a
								href={project.demo}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1.5 text-sm text-ink-300 transition-colors hover:text-clay-300"
							>
								<ArrowUpRight className="h-4 w-4" />
								Demo
							</a>
						)}
					</div>
				</div>
			</article>
		</Reveal>
	);
}

export function Projects() {
	const [filter, setFilter] = useState<'all' | 'featured'>('all');
	const shown = filter === 'featured' ? projects.filter(p => p.featured) : projects;

	return (
		<Section id="work">
			<div className="container-wide">
				<div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
					<SectionHeading
						eyebrow="Selected work"
						title="Projects with measurable outcomes."
						description="A mix of production systems, open-source work, and research. Each one solved a problem I can still describe in one sentence."
					/>
					<Reveal delay={200}>
						<div className="inline-flex rounded-lg border border-ink-800 bg-ink-900/50 p-1">
							<button
								onClick={() => setFilter('all')}
								className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
									filter === 'all' ? 'bg-ink-800 text-ink-50' : 'text-ink-400 hover:text-ink-100'
								}`}
							>
								All
							</button>
							<button
								onClick={() => setFilter('featured')}
								className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
									filter === 'featured' ? 'bg-ink-800 text-ink-50' : 'text-ink-400 hover:text-ink-100'
								}`}
							>
								Featured
							</button>
						</div>
					</Reveal>
				</div>

				<div className="mt-12 grid gap-5 md:grid-cols-2">
					{shown.map((project, i) => (
						<ProjectCard key={project.id} project={project} index={i} />
					))}
				</div>

				<Reveal delay={120}>
					<div className="mt-10 text-center">
						<a
							href="https://github.com/oybekmalikov"
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-1.5 text-sm text-ink-400 transition-colors hover:text-clay-300"
						>
							More on GitHub
							<ChevronRight className="h-4 w-4" />
						</a>
					</div>
				</Reveal>
			</div>
		</Section>
	);
}

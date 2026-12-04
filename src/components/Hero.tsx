import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';

const roles = profile.roles || ['Software Engineer', 'FullStack Developer', 'Computer Vision & AI', 'Node.js · React · Python'];

export function Hero() {
	const [roleIdx, setRoleIdx] = useState(0);
	const [typed, setTyped] = useState('');
	const [deleting, setDeleting] = useState(false);

	useEffect(() => {
		const current = roles[roleIdx];
		let timeout: ReturnType<typeof setTimeout>;
		if (!deleting && typed.length < current.length) {
			timeout = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 60);
		} else if (!deleting && typed.length === current.length) {
			timeout = setTimeout(() => setDeleting(true), 1800);
		} else if (deleting && typed.length > 0) {
			timeout = setTimeout(() => setTyped(current.slice(0, typed.length - 1)), 35);
		} else if (deleting && typed.length === 0) {
			setDeleting(false);
			setRoleIdx(i => (i + 1) % roles.length);
		}
		return () => clearTimeout(timeout);
	}, [typed, deleting, roleIdx]);

	return (
		<section className="relative grain min-h-screen overflow-hidden pt-28 pb-20">
			{/* Ambient background */}
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-clay-500/[0.07] blur-[120px]" />
				<div className="absolute right-0 top-1/3 h-[300px] w-[400px] rounded-full bg-sage-500/[0.05] blur-[100px]" />
			</div>

			{/* Grid overlay */}
			<div
				className="pointer-events-none absolute inset-0 opacity-[0.03]"
				style={{
					backgroundImage: 'linear-gradient(to right, #d6d3d1 1px, transparent 1px), linear-gradient(to bottom, #d6d3d1 1px, transparent 1px)',
					backgroundSize: '64px 64px',
					maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
				}}
			/>

			<div className="container-wide relative">
				<div className="mx-auto max-w-3xl">
					<div className="animate-fade-in flex items-center gap-3">
						<span className="relative flex h-2 w-2">
							<span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-sage-400" />
							<span className="relative inline-flex h-2 w-2 rounded-full bg-sage-400" />
						</span>
						<span className="font-mono text-xs text-ink-400">{profile.availability}</span>
					</div>

					<h1 className="mt-8 animate-fade-up font-serif text-5xl font-medium leading-[1.05] tracking-tighter2 text-ink-50 md:text-7xl text-balance">
						{profile.name.split(' ')[0]} <span className="text-gradient-clay">{profile.name.split(' ')[1]}</span>
					</h1>

					<div className="mt-6 flex h-8 items-center gap-3 font-mono text-lg text-ink-300 md:text-xl">
						<span className="text-clay-400">$</span>
						<span className="text-ink-100">{typed}</span>
						<span className="inline-block h-5 w-[2px] animate-blink bg-clay-400" />
					</div>

					<p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-ink-300 text-pretty [animation-delay:150ms]">{profile.intro}</p>

					<div className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:300ms]">
						<a
							href={profile.resumeUrl}
							target="_blank"
							rel="noreferrer"
							download="OybekMalikov.pdf"
							className="group inline-flex items-center gap-2 rounded-lg bg-clay-500 px-5 py-3 text-sm font-medium text-ink-950 transition-all hover:bg-clay-400"
						>
							<Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
							Download Resume
						</a>
						<a
							href="#contact"
							className="inline-flex items-center gap-2 rounded-lg border border-ink-700 bg-ink-900/40 px-5 py-3 text-sm text-ink-100 transition-all hover:border-ink-600 hover:bg-ink-800/40"
						>
							<Mail className="h-4 w-4 text-clay-300" />
							Contact
						</a>
					</div>

					<div className="mt-12 flex items-center gap-6 animate-fade-in [animation-delay:500ms]">
						<div className="flex items-center gap-1 text-xs text-ink-500">
							<MapPin className="h-3.5 w-3.5" />
							{profile.location}
						</div>
						<div className="h-4 w-px bg-ink-700" />
						<div className="flex items-center gap-4">
							<a
								href={profile.github}
								target="_blank"
								rel="noreferrer"
								className="text-ink-400 transition-colors hover:text-ink-100"
								aria-label="GitHub"
							>
								<Github className="h-4.5 w-4.5" />
							</a>
							<a
								href={profile.linkedin}
								target="_blank"
								rel="noreferrer"
								className="text-ink-400 transition-colors hover:text-ink-100"
								aria-label="LinkedIn"
							>
								<Linkedin className="h-4.5 w-4.5" />
							</a>
							<a href={`mailto:${profile.email}`} className="text-ink-400 transition-colors hover:text-ink-100" aria-label="Email">
								<Mail className="h-4.5 w-4.5" />
							</a>
						</div>
					</div>
				</div>
			</div>

			{/* Scroll cue */}
			<div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
				<span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-600">Scroll</span>
				<div className="h-10 w-px bg-gradient-to-b from-ink-600 to-transparent" />
			</div>
		</section>
	);
}

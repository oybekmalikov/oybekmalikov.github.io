import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
	return (
		<footer className="border-t border-ink-900/80 bg-ink-950">
			<div className="container-wide py-12">
				<div className="flex flex-col items-center justify-between gap-6 md:flex-row">
					<div className="text-center md:text-left">
						<div className="font-serif text-lg text-ink-100">{profile.name}</div>
						<div className="mt-1 text-sm text-ink-500">
							{profile.role} · {profile.location}
						</div>
					</div>

					<div className="flex items-center gap-4">
						<a
							href={profile.github}
							target="_blank"
							rel="noreferrer"
							className="text-ink-500 transition-colors hover:text-ink-100"
							aria-label="GitHub"
						>
							<Github className="h-5 w-5" />
						</a>
						<a
							href={profile.linkedin}
							target="_blank"
							rel="noreferrer"
							className="text-ink-500 transition-colors hover:text-ink-100"
							aria-label="LinkedIn"
						>
							<Linkedin className="h-5 w-5" />
						</a>
						<a href={`mailto:${profile.email}`} className="text-ink-500 transition-colors hover:text-ink-100" aria-label="Email">
							<Mail className="h-5 w-5" />
						</a>
						<button
							onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
							className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-700 text-ink-400 transition-colors hover:border-clay-500/40 hover:text-clay-300"
							aria-label="Back to top"
						>
							<ArrowUp className="h-4 w-4" />
						</button>
					</div>
				</div>

				<div className="mt-8 border-t border-ink-900/60 pt-6 text-center">
					<p className="font-mono text-xs text-ink-600">
						© {new Date().getFullYear()} {profile.name}
					</p>
				</div>
			</div>
		</footer>
	);
}

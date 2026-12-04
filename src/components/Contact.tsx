import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Download, Github, Linkedin, Loader2, Mail, Phone, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Reveal, Section, SectionHeading } from './primitives';

export function Contact() {
	const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
	const [form, setForm] = useState({ name: '', email: '', message: '' });
	const [feedbackMsg, setFeedbackMsg] = useState('');

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setStatus('loading');
		setFeedbackMsg('');

		const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

		if (!accessKey) {
			setStatus('error');
			setFeedbackMsg('Web3Forms Access Key not settled');
			return;
		}

		try {
			const res = await fetch('https://api.web3forms.com/submit', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
				},
				body: JSON.stringify({
					access_key: accessKey,
					name: form.name,
					email: form.email,
					message: form.message,
					from_name: `${form.name} (Portfolio Contact)`,
					subject: `New message: ${form.name} sent from portfolio`,
				}),
			});

			const data = await res.json();

			if (data.success) {
				setStatus('success');
				setFeedbackMsg('Thank you for your message, I will contact you soon.');
				setForm({ name: '', email: '', message: '' });
				setTimeout(() => {
					setStatus('idle');
					setFeedbackMsg('');
				}, 6000);
			} else {
				setStatus('error');
				setFeedbackMsg('An error occurred. Please try again or email me directly');
				setTimeout(() => setStatus('idle'), 6000);
			}
		} catch {
			setStatus('error');
			setFeedbackMsg('There was a network error. Please email me directly.');
			setTimeout(() => setStatus('idle'), 6000);
		}
	};

	const telegramHandle = profile.telegram?.replace(/^https?:\/\/t\.me\//, '@');
	const channels = [
		{ icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
		...(profile.telegram ? [{ icon: Send, label: 'Telegram', value: telegramHandle ?? profile.telegram, href: profile.telegram }] : []),
		{ icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
		{ icon: Github, label: 'GitHub', value: '@oybekmalikov', href: profile.github },
		{ icon: Linkedin, label: 'LinkedIn', value: 'in/oybek-malikov', href: profile.linkedin },
	];

	return (
		<Section id="contact">
			<div className="container-wide">
				<SectionHeading
					eyebrow="Get in touch"
					title="Let's build something reliable."
					description="I'm open to discussing software engineering roles, high-performance web systems, and applied AI & Computer Vision collaborations."
				/>

				<div className="mt-14 grid gap-8 md:grid-cols-[1fr_1.2fr]">
					{/* Channels */}
					<Reveal>
						<div className="space-y-4">
							{channels.map(c => (
								<a
									key={c.label}
									href={c.href}
									target={c.href.startsWith('http') ? '_blank' : undefined}
									rel="noreferrer"
									className="card-surface group flex items-center gap-4 p-5"
								>
									<span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-700 bg-ink-900 text-clay-300 transition-colors group-hover:border-clay-500/40 group-hover:text-clay-200">
										<c.icon className="h-5 w-5" />
									</span>
									<div className="flex-1">
										<div className="text-xs text-ink-500">{c.label}</div>
										<div className="text-sm text-ink-100">{c.value}</div>
									</div>
									<ArrowUpRight className="h-4 w-4 text-ink-600 transition-all group-hover:text-clay-300 group-hover:translate-x-0.5" />
								</a>
							))}

							<a
								href={profile.resumeUrl}
								target="_blank"
								rel="noreferrer"
								download="OybekMalikov.pdf"
								className="card-surface group flex items-center gap-4 p-5"
							>
								<span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sage-500/30 bg-sage-500/5 text-sage-300 transition-colors group-hover:border-sage-500/50 group-hover:text-sage-200">
									<Download className="h-5 w-5" />
								</span>
								<div className="flex-1">
									<div className="text-xs text-ink-500">Resume</div>
									<div className="text-sm text-ink-100">Download</div>
								</div>
								<ArrowUpRight className="h-4 w-4 text-ink-600 transition-all group-hover:text-sage-300 group-hover:translate-x-0.5" />
							</a>
						</div>
					</Reveal>

					{/* Form */}
					<Reveal delay={120}>
						<form onSubmit={handleSubmit} className="card-surface p-6 md:p-7">
							<div className="grid gap-5 sm:grid-cols-2">
								<div>
									<label className="block text-xs text-ink-400">Name</label>
									<input
										type="text"
										required
										value={form.name}
										onChange={e => setForm({ ...form, name: e.target.value })}
										className="mt-2 w-full rounded-lg border border-ink-700 bg-ink-950/60 px-3.5 py-2.5 text-sm text-ink-100 outline-none transition-colors placeholder:text-ink-600 focus:border-clay-500/50"
										placeholder="Your name"
									/>
								</div>
								<div>
									<label className="block text-xs text-ink-400">Email</label>
									<input
										type="email"
										required
										value={form.email}
										onChange={e => setForm({ ...form, email: e.target.value })}
										className="mt-2 w-full rounded-lg border border-ink-700 bg-ink-950/60 px-3.5 py-2.5 text-sm text-ink-100 outline-none transition-colors placeholder:text-ink-600 focus:border-clay-500/50"
										placeholder="you@company.com"
									/>
								</div>
							</div>
							<div className="mt-5">
								<label className="block text-xs text-ink-400">Message</label>
								<textarea
									required
									rows={5}
									value={form.message}
									onChange={e => setForm({ ...form, message: e.target.value })}
									className="mt-2 w-full resize-none rounded-lg border border-ink-700 bg-ink-950/60 px-3.5 py-2.5 text-sm text-ink-100 outline-none transition-colors placeholder:text-ink-600 focus:border-clay-500/50"
									placeholder="Tell me about the project, role, or problem you're trying to solve."
								/>
							</div>

							{feedbackMsg && (
								<div
									className={`mt-4 flex items-center gap-2 rounded-lg p-3 text-xs leading-relaxed ${
										status === 'success'
											? 'border border-sage-500/30 bg-sage-500/10 text-sage-300'
											: 'border border-accent-500/30 bg-accent-500/10 text-accent-300'
									}`}
								>
									{status === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
									<span>{feedbackMsg}</span>
								</div>
							)}

							<button
								type="submit"
								disabled={status === 'loading'}
								className={`mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition-all ${
									status === 'success'
										? 'bg-sage-500/20 text-sage-300'
										: status === 'loading'
											? 'bg-clay-500/70 text-ink-950 cursor-wait'
											: 'bg-clay-500 text-ink-950 hover:bg-clay-400'
								}`}
							>
								{status === 'loading' ? (
									<>
										Sending...
										<Loader2 className="h-4 w-4 animate-spin" />
									</>
								) : status === 'success' ? (
									<>
										Message sent!
										<CheckCircle2 className="h-4 w-4" />
									</>
								) : (
									<>
										Send message
										<Send className="h-4 w-4" />
									</>
								)}
							</button>
						</form>
					</Reveal>
				</div>
			</div>
		</Section>
	);
}

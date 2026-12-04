import { useEffect, useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { navItems, profile } from '@/data/portfolio';

export function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState<string>('');

	useEffect(() => {
		const onScroll = () => {
			setScrolled(window.scrollY > 24);
			const sections = navItems.map(n => n.href.slice(1));
			let current = '';
			for (const id of sections) {
				const el = document.getElementById(id);
				if (el) {
					const rect = el.getBoundingClientRect();
					if (rect.top <= 120 && rect.bottom > 120) {
						current = id;
						break;
					}
				}
			}
			setActive(current);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const handleNav = (href: string) => {
		setOpen(false);
		const el = document.querySelector(href);
		el?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
				scrolled ? 'border-b border-ink-800/80 bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
			}`}
		>
			<nav className="container-wide flex h-16 items-center justify-between md:h-18">
				<button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group flex items-center gap-2.5">
					<span className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink-700 bg-ink-900 text-clay-300 transition-colors group-hover:border-clay-500/60 group-hover:text-clay-200">
						<Terminal className="h-4 w-4" />
					</span>
					<span className="font-mono text-sm text-ink-200">
						{profile.name.split(' ')[0].toLowerCase()}
						{profile.name.split(' ')[1].toLowerCase()}
						<span className="text-clay-400">.dev</span>
					</span>
				</button>

				<div className="hidden items-center gap-1 md:flex">
					{navItems.map(item => (
						<button
							key={item.href}
							onClick={() => handleNav(item.href)}
							className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
								active === item.href.slice(1) ? 'text-ink-50' : 'text-ink-400 hover:text-ink-100'
							}`}
						>
							{item.label}
							{active === item.href.slice(1) && (
								<span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-clay-400 to-transparent" />
							)}
						</button>
					))}
				</div>

				<div className="hidden md:block">
					<button
						onClick={() => handleNav('#contact')}
						className="rounded-lg border border-ink-700 bg-ink-900/60 px-4 py-2 text-sm text-ink-100 transition-all hover:border-clay-500/50 hover:bg-ink-800/60"
					>
						Get in touch
					</button>
				</div>

				<button
					onClick={() => setOpen(!open)}
					className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-700 text-ink-200 md:hidden"
					aria-label="Toggle menu"
				>
					{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
				</button>
			</nav>

			{open && (
				<div className="border-t border-ink-800 bg-ink-950/95 backdrop-blur-xl md:hidden">
					<div className="container-wide flex flex-col gap-1 py-4">
						{navItems.map(item => (
							<button
								key={item.href}
								onClick={() => handleNav(item.href)}
								className="rounded-lg px-3 py-2.5 text-left text-sm text-ink-300 hover:bg-ink-800/60 hover:text-ink-50"
							>
								{item.label}
							</button>
						))}
					</div>
				</div>
			)}
		</header>
	);
}

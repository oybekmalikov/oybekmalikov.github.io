export type Profile = {
	name: string;
	role: string;
	roles: string[];
	location: string;
	phone: string;
	availability: string;
	tagline: string;
	intro: string;
	email: string;
	github: string;
	linkedin: string;
	telegram?: string;
	resumeUrl: string;
};

export const profile: Profile = {
	name: 'Oybek Malikov',
	role: 'Software Engineer',
	roles: ['Software Engineer', 'ML && DL Engineer'],
	location: 'Tashkent, Uzbekistan',
	phone: '+998-94-221-95-10',
	availability: 'Open to select opportunities',
	tagline: 'Bridging robust web architecture with applied intelligent systems.',
	intro:
		'Software Engineer focused on scalable web architecture, backend logic, and end-to-end Machine Learning & Deep Learning systems. Experienced in building enterprise ERP platforms, DLP security protocols, and real-time Computer Vision pipelines.',
	email: 'o.r.malikov@gmail.com',
	github: 'https://github.com/oybekmalikov',
	linkedin: 'https://linkedin.com/in/oybek-malikov',
	telegram: 'https://t.me/Oybek_Malikov',
	resumeUrl: '/OybekMalikov.pdf',
};

export const about = {
	eyebrow: 'About Me',
	title: 'Engineering systems with intelligence at their core.',
	paragraphs: [
		"I'm a Software Engineer focused on backend and full-stack web architecture, system logic, and end-to-end Machine Learning & Deep Learning. My work spans modular web platforms, classical ML and gradient boosting ensembles, deep neural architectures (CNNs, RNNs, Transformers), and serving models in production.",
		'Currently pursuing a B.Sc. in Artificial Intelligence at the National University of Uzbekistan — combining foundations in probability, statistics, linear algebra, calculus, and optimization with practical systems engineering.',
	],
	stats: [
		{ value: '3+', label: 'Years coding' },
		{ value: '1+', label: 'Years production exp' },
		{ value: '5+', label: 'Real projects' },
		{ value: '6+', label: 'Specialized credentials' },
	],
};

export type NavItem = { label: string; href: string };
export const navItems: NavItem[] = [
	{ label: 'About', href: '#about' },
	{ label: 'Core Focus', href: '#skills' },
	{ label: 'Work', href: '#work' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Certifications', href: '#awards' },
	{ label: 'Contact', href: '#contact' },
];

export type SkillGroup = {
	title: string;
	domain: string;
	description: string;
	skills: { name: string; note?: string }[];
};

export const skillGroups: SkillGroup[] = [
	{
		title: 'Web & Systems Architecture',
		domain: '01',
		description: 'Modular backends, reliable data models, and system-level communication protocols.',
		skills: [
			{ name: 'TypeScript & Node.js', note: 'NestJS, Express, Fastify' },
			{ name: 'Data Modeling & Storage', note: 'PostgreSQL, MySQL, MongoDB' },
			{ name: 'Caching & Async State', note: 'Redis, session & queue pipelines' },
			{ name: 'Distributed Protocols', note: 'Agent-server comms, REST, DLP' },
			{ name: 'System Design & Modularity', note: 'End-to-end ERP & service boundaries' },
		],
	},
	{
		title: 'Machine Learning & Deep Learning',
		domain: '02',
		description: 'From statistical modeling and gradient boosting to neural architectures and transformers.',
		skills: [
			{ name: 'Classical ML & Ensembles', note: 'Scikit-learn, XGBoost, LightGBM, CatBoost' },
			{ name: 'Deep Learning', note: 'PyTorch, TensorFlow, MLP, CNN, RNN / LSTM / GRU' },
			{ name: 'Transformers & NLP', note: 'Attention, HuggingFace, BERT, Vision Transformers' },
			{ name: 'Computer Vision & Specialized', note: 'OpenCV, MediaPipe, Time Series, Anomaly Detection, RL / RLHF' },
			{ name: 'Math, Stats & Interpretability', note: 'Linear algebra, calculus, probability, SHAP, LIME' },
		],
	},
	{
		title: 'ML Serving, Interface & Infra',
		domain: '03',
		description: 'End-to-end data pipelines, model serving APIs, and production-ready interfaces.',
		skills: [
			{ name: 'Model Serving & APIs', note: 'FastAPI, Flask, inference optimization' },
			{ name: 'Data & Experimentation', note: 'Python, NumPy, Pandas, EDA, feature engineering' },
			{ name: 'React & Next.js', note: 'Component architecture, SSR, Zustand, Redux, Tailwind CSS' },
			{ name: 'Containers & Operations', note: 'Docker, cloud deployment, monitoring & logging' },
		],
	},
];

export type Project = {
	id: string;
	name: string;
	category: string;
	year: string;
	status: 'Production' | 'Research' | 'Open Source' | 'Archived';
	summary: string;
	problem: string;
	stack: string[];
	metrics: { label: string; value: string }[];
	github?: string;
	demo?: string;
	featured: boolean;
};

export const projects: Project[] = [
	{
		id: 'gestura-uzsl',
		name: 'Gestura — Uzbek Sign Language Translator',
		category: 'Applied ML & Multimodal AI',
		year: '2027',
		status: 'Research',
		summary:
			'Bidirectional sign-language translation system converting webcam sign gestures into Uzbek text via sequence/vision modeling and rendering Uzbek text into mascot sign animations.',
		problem:
			'Lack of open Uzbek Sign Language datasets and accessible real-time two-way communication tools for speech- and hearing-impaired users.',
		stack: ['Python', 'PyTorch', 'OpenCV', 'MediaPipe', 'FastAPI', 'React.js'],
		metrics: [
			{ label: 'Dataset', value: '[X] Classes / [Y] Clips' },
			{ label: 'Accuracy', value: '[X]% F1 / Top-1' },
			{ label: 'Pipeline', value: 'Sign ↔ Uzbek Text' },
		],
		github: 'https://github.com/oybekmalikov/gestura',
		demo: 'https://...',
		featured: true,
	},
	{
		id: 'studify',
		name: 'Studify ERP System',
		category: 'Enterprise Software',
		year: '2026',
		status: 'Production',
		summary:
			'CRM platform for educational institutions and training centers specializing in education and teaching',
		problem:
			'In many, especially small and medium-sized educational institutions and training centers, work and educational processes are not systematized. This project will help to systematize, control and easily manage the work and, above all, the educational process.',
		stack: ['Nest.js', 'Next.js', 'MongoDB', 'TypeScript', 'Tailwind CSS',],
		metrics: [
			{ label: 'Architecture', value: 'End-to-End' },
			{ label: 'Role', value: 'FullStack Lead' },
			{ label: 'Status', value: 'Live' },
		],
		github: 'https://github.com/oybekmalikov/studify',
		demo: 'https://studify-demo.vercel.app',
		featured: true,
	},
	{
		id: 'datagaze-dlp',
		name: 'Enterprise DLP Agent-Server Core',
		category: 'Distributed Systems & Security',
		year: '2025',
		status: 'Production',
		summary:
			'Backend services and reliable agent-server communication protocols for an endpoint Data Loss Prevention (DLP) platform enforcing real-time security policies.',
		problem:
			'Monitoring distributed endpoints required low-overhead telemetry, fault-tolerant policy delivery, and consistent state handling without degrading host performance.',
		stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Agent Protocols'],
		metrics: [
			{ label: 'Architecture', value: 'Agent-Server' },
			{ label: 'Focus', value: 'Policy & Telemetry' },
			{ label: 'Access', value: 'Enterprise / NDA' },
		],
		featured: false,
	},
];

export type ExperienceItem = {
	role: string;
	org: string;
	period: string;
	location: string;
	type: 'Work' | 'Education';
	description: string;
	highlights: string[];
	stack?: string[];
};

export const experience: ExperienceItem[] = [
	{
		role: 'Software Engineer',
		org: 'JSC Almalyk Mining And Metallurgical Complex (AMMC)',
		period: '07/2026 — Present',
		location: 'Tashkent, Uzbekistan',
		type: 'Work',
		description:
			'Architecting enterprise ERP solutions and deploying production computer vision models for industrial automation and workplace safety.',
		highlights: [
			'Architected and developed a comprehensive end-to-end ERP system from scratch, handling both frontend UI and complex backend logic to streamline business operations.',
			"Designed and deployed real-time Computer Vision models to monitor workplace safety, automating the detection of employees' adherence to personal protective equipment (PPE) protocols.",
			'Implemented student engagement tracking systems using OpenCV and MediaPipe to detect drowsiness and monitor attention levels during educational sessions.',
		],
		stack: ['Node.js', 'React.js', 'Python', 'OpenCV', 'MediaPipe', 'PostgreSQL', 'FastAPI'],
	},
	{
		role: 'Backend Developer',
		org: 'Datagaze LLC',
		period: '09/2025 — 03/2026',
		location: 'Tashkent, Uzbekistan',
		type: 'Work',
		description: 'Engineered core features and distributed communication protocols for an enterprise Data Loss Prevention (DLP) security platform.',
		highlights: [
			'Developed and enhanced features for an enterprise DLP (Data Loss Prevention) platform with agent-based architecture.',
			'Improved code quality and system performance through refactoring, modular design principles, and strict protocol handling.',
			'Gained deep understanding of endpoint monitoring, policy enforcement, and data security mechanisms.',
			'Collaborated on agent-server communication protocols and monitored system behavior across distributed endpoints.',
		],
		stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Security Protocols', 'Distributed Systems'],
	},
	{
		role: 'FullStack Developer',
		org: 'SuperAI',
		period: '08/2025 — 09/2025',
		location: 'Tashkent, Uzbekistan',
		type: 'Work',
		description: 'Built backend microservices and modern frontend interfaces for an AI-focused application platform.',
		highlights: [
			'Built backend and frontend foundations for an AI-focused platform using Node.js and React.js.',
			'Designed and implemented initial API logic, endpoints, and microservice scaffolding.',
			'Prepared the system architecture for seamless AI model integration and high-throughput workloads.',
		],
		stack: ['Node.js', 'React.js', 'Express.js', 'REST APIs', 'Microservices'],
	},
	{
		role: 'B.Sc. in Artificial Intelligence',
		org: 'National University of Uzbekistan (NUU)',
		period: '09/2023 — 07/2027 (Expected)',
		location: 'Tashkent, Uzbekistan',
		type: 'Education',
		description:
			'Faculty of Applied Mathematics and Intelligent Technologies. Intensive specialization in Artificial Intelligence, machine learning algorithms, higher mathematics, and software engineering.',
		highlights: [
			'Core AI & Machine Learning: Deep Learning, Neural Networks, Computer Vision, Natural Language Processing (NLP), Expert Systems & Reasoning/Planning.',
			'Higher Mathematics: Advanced Calculus, Linear Algebra, Probability & Statistics, Optimization Methods in AI.',
			'Computer Science: Advanced Algorithms & Data Structures, Foundational Programming (Python, C), Advanced DB Management & Data Science.',
		],
		stack: ['Python', 'C', 'PyTorch', 'TensorFlow', 'Data Science', 'Linear Algebra', 'Algorithms'],
	},
	{
		role: 'Applied IT and AI | Machine Learning',
		org: 'UzCard Academy',
		period: '05/2026 — 10/2026',
		location: 'Tashkent, Uzbekistan',
		type: 'Education',
		description: '5-month intensive professional program focused on industrial AI/ML applications, data science, and financial cybersecurity.',
		highlights: [
			'Industrial cases in Applied AI and Machine Learning with real-world financial workflows.',
			'CyberSecurity with AI, risk analysis, and UZCARD internal reporting mechanisms.',
			'Python, Advanced Database Management, and Data Science analytics.',
		],
		stack: ['Python', 'Applied ML', 'Data Science', 'AI Security', 'Databases'],
	},
	{
		role: 'FullStack Development (Node.js + React.js)',
		org: "Najot Ta'lim LLC",
		period: '01/2025 — 09/2025',
		location: 'Tashkent, Uzbekistan',
		type: 'Education',
		description:
			'9-month intensive professional software engineering bootcamp covering full-stack web architectures from database modeling to modern reactive frontends.',
		highlights: [
			'Backend mastery: JavaScript, TypeScript, Node.js, Express.js, Nest.js, REST APIs.',
			'Frontend mastery: React.js, Next.js, state management, modern styling.',
			'Databases & DevOps: PostgreSQL, MySQL, MongoDB, Redis, Docker, Git collaboration.',
		],
		stack: ['JavaScript', 'TypeScript', 'Node.js', 'Nest.js', 'React.js', 'PostgreSQL', 'Docker'],
	},
];

export type Award = {
	title: string;
	issuer: string;
	year: string;
	type: 'Award' | 'Certification' | 'Competition';
	description: string;
};

export const awards: Award[] = [
	{
		title: 'Machine Learning Specialization',
		issuer: 'DeepLearning.AI & Stanford Online',
		year: '2024',
		type: 'Certification',
		description:
			'Comprehensive 3-course program covering supervised and unsupervised learning, recommender systems, and practical ML best practices.',
	},
	{
		title: 'Deep Learning Specialization',
		issuer: 'DeepLearning.AI',
		year: '2024',
		type: 'Certification',
		description:
			'Neural network foundations, optimization, Convolutional Neural Networks (CNNs), and Sequence Models.',
	},
	{
		title: 'Algorithms Specialization',
		issuer: 'Stanford Online',
		year: '2024',
		type: 'Certification',
		description:
			'Design and analysis of algorithms: divide-and-conquer, greedy algorithms, dynamic programming, and graph algorithms.',
	},
];

export type Publication = {
	title: string;
	venue: string;
	year: string;
	type: 'Paper' | 'Article' | 'Talk';
	summary: string;
	links: { label: string; href: string }[];
};

export const publications: Publication[] = [
	{
		title: 'Real-Time PPE Detection in Industrial Environments with OpenCV & MediaPipe',
		venue: 'Engineering Notes',
		year: '2026',
		type: 'Article',
		summary:
			'Practical approaches to deploying edge Computer Vision pipelines to automate workplace safety and personal protective equipment adherence in industrial facilities.',
		links: [{ label: 'Read Note', href: '#' }],
	},
	{
		title: 'Architecting Agent-Based Data Loss Prevention (DLP) with Node.js',
		venue: 'System Design Blog',
		year: '2025',
		type: 'Article',
		summary:
			'Exploring lightweight agent-server communication protocols, endpoint policy enforcement, and low-overhead data monitoring in distributed networks.',
		links: [{ label: 'Read Article', href: '#' }],
	},
	{
		title: 'From Monolith to Modular ERP: Balancing Speed and Maintainability',
		venue: 'Architecture Review',
		year: '2025',
		type: 'Article',
		summary:
			'Lessons learned from designing an end-to-end ERP platform from scratch, managing state synchronization between backend logic and dynamic UI.',
		links: [{ label: 'Read Article', href: '#' }],
	},
];

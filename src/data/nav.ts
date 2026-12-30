export type NavItem = {
	label: string;
	href: string;
	external?: boolean;
	aliases: string[];
};

export type ContactLink = {
	label: string;
	href: string;
	icon: 'github' | 'linkedin' | 'email' | 'steam';
	external?: boolean;
	aliases: string[];
};

export const navItems: NavItem[] = [
	{ label: 'Homepage', href: '/', aliases: ['home', '~', ''] },
	{ label: 'Resume', href: '/resume', aliases: ['resume'] },
	{ label: 'About', href: '/about', aliases: ['about', 'whoami'] },
	{ label: 'Projects', href: '/projects', aliases: ['projects'] },
	{
		label: 'References',
		href: '/references',
		aliases: ['references', 'credits', 'refs'],
	},
	{
		label: 'Game reviews',
		href: '/comingsoon',
		external: false,
		aliases: ['game-reviews', 'game reviews', 'reviews'],
	},
];

export const contactLinks: ContactLink[] = [
	{
		label: 'GitHub',
		href: 'https://github.com/ElTac0',
		aliases: ['github', 'git', 'hub'],
		external: true,
		icon: 'github',
	},
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/izakpz/',
		aliases: ['linkedin'],
		external: true,
		icon: 'linkedin',
	},
	{
		label: 'Email',
		href: 'mailto:puenteizak@live.com',
		aliases: ['email', 'mail', 'contact'],
		icon: 'email',
	},
	{
		label: 'Steam',
		href: 'https://steamcommunity.com/id/Perf_Tac0/',
		aliases: ['steam'],
		external: true,
		icon: 'steam',
	},
];

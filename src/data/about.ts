export type SkillGroup = { label: string; items: string[] };

export type Special = {
	stat: 'STR' | 'PER' | 'END' | 'CHA' | 'INT' | 'AGI' | 'LCK';
	label: string;
	value: number; // 1–10
};

export const skills: SkillGroup[] = [
	{
		label: 'LANG',
		items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'C'],
	},
	{
		label: 'WEB',
		items: [
			'React',
			'Next.js',
			'Node.js',
			'Astro',
			'Prisma',
			'Zod',
			'Mantine',
			'Flask',
		],
	},
	{
		label: 'DATA',
		items: [
			'pandas',
			'NumPy',
			'scikit-learn',
			'SciPy',
			'Matplotlib',
			'Jupyter',
		],
	},
	{ label: 'DB', items: ['PostgreSQL', 'SQLite'] },
	{
		label: 'TOOLS',
		items: ['Git/GitHub', 'Docker', 'Linux', 'Vercel', 'Vitest', 'Jira'],
	},
];

export const special: Special[] = [
	{ stat: 'STR', label: 'Strength', value: 6 },
	{ stat: 'PER', label: 'Perception', value: 7 },
	{ stat: 'END', label: 'Endurance', value: 6 },
	{ stat: 'CHA', label: 'Charisma', value: 4 },
	{ stat: 'INT', label: 'Intelligence', value: 10 },
	{ stat: 'AGI', label: 'Agility', value: 6 },
	{ stat: 'LCK', label: 'Luck', value: 10 },
];

export const lookingFor: string | null = 'Software engineering & data roles';

export const bio: string[] = [
	'Howdy, partner!',
	"My name is Izak, and I'm a Computer Science and Applied Mathematics double major from Sacramento State (December 2026).",
	"In college, I got to dabble in a bit of everything: security and countermeasures, working close to the system in C, making a small game with Java and Codename One, and training machine learning models. I found out that I enjoy building things that provide something for someone, so The Unreel Take and this website have been my favorite projects to work on. I also had fun making my MFA project. Even though it doesn't get used, I enjoyed learning about security. Outside of school, I run private game servers on my NAS so my friends and I can play games like Valheim and Minecraft.",
	`I've tutored math and statistics on and off since 2020, in English and Spanish, both privately and for Math Tutor Buddies at Sacramento State. My favorite moment is when everything starts to click and the tutee has their "oohhhhhh" moment.`,
	"I'm currently looking for software engineering and data roles.",
];

export const offDuty: { label: string; value: string }[] = [
	{ label: 'SPEAKS', value: 'English & Español' },
	{ label: 'GAMES', value: 'RPG, survival, open world, FPS' },
	{
		label: 'MUSIC',
		value:
			'Mac Miller, Don Toliver, Playboi Carti, Joji, Masayoshi Takanaka, Nirvana, Mastodon, The Strokes, Foo Fighters',
	},
	{ label: 'RIG', value: 'Intel i7 (12th gen), RX 6900 XT, 32 GB RAM' },
];

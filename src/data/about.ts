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
	{ stat: 'END', label: 'Endurance', value: 8 },
	{ stat: 'CHA', label: 'Charisma', value: 9 },
	{ stat: 'INT', label: 'Intelligence', value: 8 },
	{ stat: 'AGI', label: 'Agility', value: 7 },
	{ stat: 'LCK', label: 'Luck', value: 3 },
];

export const bio: string[] = [
	"Hi, I'm Izak, a Computer Science and Applied Mathematics double major at Sacramento State, graduating December 2026.",
	'I like building things that sit close to the system, like caches, allocators, and file-system checkers in C, and things people actually use, like the full-stack review site my senior project team shipped for a real client.',
	"I've tutored math since 2020, in English and Spanish, so I care about explaining things clearly. Outside of class I write game reviews and run a few servers on my home NAS.",
];

export type Project = {
	slug: string;
	title: string;
	description: string;
	type: 'Course' | 'Personal' | 'Group';
	course?: string;
	date: string;
	languages: string[];
	field: 'CS' | 'DATA';
	repo?: string;
	link?: string;
	status?: 'Complete' | 'In Progress' | 'Delivered';
	highlights?: string[];
};

export const projects: Project[] = [
	{
		slug: 'mfa-project',
		title: 'MFA Project',
		type: 'Course',
		date: '2026-07',
		languages: ['Python'],
		course: 'CSC 154 - Computer System Attacks and Countermeasures',
		status: 'Complete',
		description:
			'Python and Flask authentication server with SMS one-time codes over TLS.',
		highlights: [
			'bcrypt password hashing, with account lockout for 15 minutes after 5 failed logins',
			'6-digit codes from a secure random source, expiring after 5 minutes and cleared after use',
			'HTTPS with a self-signed local CA, plus a command-line client for the register, login and verify flow',
		],
		field: 'CS',
		repo: 'https://github.com/ElTac0/mfa-project',
	},
	{
		slug: 'process-lifecycle-lab',
		title: 'Process Lifecycle Lab',
		type: 'Course',
		date: '2026-09',
		languages: ['C'],
		course: 'CSC 139 - Operating System Principles',
		status: 'Complete',
		description:
			'Linux process controller in C that walks children through fork, exec, zombie state and reaping.',
		highlights: [
			'Confirms each child is a zombie by parsing /proc/<pid>/stat, handling names that contain spaces or parentheses',
			'Reaps with waitpid using an EINTR retry loop, and cleans up every child even when a step fails partway through',
			'Tested on valid and invalid input plus a forced exec failure; Valgrind reports no leaks',
		],
		field: 'CS',
		repo: 'https://github.com/ElTac0/process-lifecycle-lab',
	},
	{
		slug: 'concurrent-fetch-cache',
		title: 'Concurrent Fetch Cache Lab',
		type: 'Course',
		date: '2026-11',
		languages: ['C'],
		course: 'CSC 139 - Operating System Principles',
		status: 'Complete',
		description:
			'Multithreaded fetch-on-miss cache where up to 16 client threads share one memory pool.',
		highlights: [
			'Designed the full synchronization layer: no lock held during slow I/O, so hits stay fast',
			'Coalesces duplicate misses into one fetch, throttles concurrent fetches with a condition variable, and shuts down cleanly',
			'Reference-counted in-flight records prevent use-after-free; 0 Helgrind races and 0 Valgrind leaks',
		],
		field: 'CS',
		repo: 'https://github.com/ElTac0/concurrent-fetch-cache',
	},
	{
		slug: 'variable-size-cache',
		title: 'Variable Size Cache Lab',
		type: 'Course',
		date: '2026-10',
		languages: ['C'],
		course: 'CSC 139 - Operating System Principles',
		status: 'Complete',
		description:
			'Variable-size object cache in C with a custom allocator and FIFO or clock eviction.',
		highlights: [
			'Embedded block-list allocator that splits blocks on allocation and coalesces neighbors on free',
			'First-fit and best-fit placement, with an evict-and-retry loop when no free region fits',
			'Allocator invariants checked after every operation; Valgrind-clean with 4 client threads',
		],
		field: 'CS',
		repo: 'https://github.com/ElTac0/variable-size-cache',
	},
	{
		slug: 'vsfs-inspector',
		title: 'VSFS Inspector Lab',
		type: 'Course',
		date: '2026-12',
		languages: ['C'],
		course: 'CSC 139 - Operating System Principles',
		status: 'Complete',
		description:
			'Read-only file-system checker, like fsck -n, that finds crash damage in VSFS disk images.',
		highlights: [
			'Recursive directory walk with cycle detection, plus a second pass that cross-checks every inode and block against the bitmaps',
			'Detects leaked, unmarked and duplicate blocks, dangling entries, orphan inodes, wrong link counts and directory cycles',
			'Treats on-disk data as untrusted: range-checks every block pointer; Valgrind-clean on all 8 test images',
		],
		field: 'CS',
		repo: 'https://github.com/ElTac0/vsfs-inspector',
	},
	{
		slug: 'steam-player-count-prj',
		title: 'Steam Player Count Project',
		type: 'Personal',
		date: '2026-09',
		languages: ['Python'],
		status: 'In Progress',
		description:
			'Python data collector that tracks player counts and sale status for 1,000+ Steam games.',
		highlights: [
			'Polls the Steam Web API and SteamSpy on a schedule, with rate limiting built in',
			'Stores timestamped player and price snapshots in SQLite; runs in Docker',
			'Building the dataset for an event study on whether sales cause lasting or temporary player growth',
		],
		field: 'DATA',
		repo: 'https://github.com/ElTac0/SteamPlayerCountPrj',
	},
	{
		slug: 'the-unreel-take',
		title: 'The Unreel Take',
		type: 'Group',
		date: '2026-12',
		languages: ['TypeScript'],
		status: 'Delivered',
		description:
			'Full-stack blog platform with an admin dashboard, built by a student team for a real client over 9 sprints.',
		highlights: [
			"Integrated Google Analytics 4 through Google Tag Manager, and connected the GA Data API to power the dashboard's analytics",
			'Built admin dashboard UI: redesigned media request cards and the Recent Broadcasts list for the email feature',
			"Did database schema and DAL/DTO work, and migrated the template feature to the team's new server-action structure",
			'Stack: Node.js, Next.js, React, Prisma, Postgres (Neon), Better Auth, deployed on Vercel',
		],
		field: 'CS',
		link: 'https://theunreeltake.com/',
	},
];

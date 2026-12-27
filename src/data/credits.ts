export type Credit = {
	name: string;
	author: string;
	url: string;
	usedFor: string;
};

export type CreditGroup = {
	title: string;
	items: Credit[];
};

export const credits: CreditGroup[] = [
	{
		title: 'CODE',
		items: [
			{
				name: 'Rotating ASCII Globe',
				author: 'thykka',
				url: 'https://codepen.io/thykka/pen/JEqwXE',
				usedFor:
					'The spinning ASCII globe on the homepage, including its Earth texture',
			},
			{
				name: 'ASCII Art Generator',
				author: 'Tamino Martinius',
				url: 'https://codepen.io/TaminoMartinius/pen/jpgqrZ',
				usedFor:
					'The character-matching approach behind the ASCII portrait on the About page',
			},
		],
	},
	{
		title: 'FONTS',
		items: [
			{
				name: 'VT323',
				author: 'Peter Hull',
				url: 'https://fonts.google.com/specimen/VT323',
				usedFor: 'Display and terminal text',
			},
			{
				name: 'Share Tech Mono',
				author: 'Carrois Apostrophe',
				url: 'https://fonts.google.com/specimen/Share+Tech+Mono',
				usedFor: 'Body text',
			},
		],
	},
	{
		title: 'TOOLS',
		items: [
			{
				name: 'Astro',
				author: 'The Astro team',
				url: 'https://astro.build',
				usedFor: 'Site framework',
			},
			{
				name: 'three.js',
				author: 'three.js authors',
				url: 'https://threejs.org',
				usedFor: 'Rendering the globe',
			},
			{
				name: 'Fontsource',
				author: 'Fontsource',
				url: 'https://fontsource.org',
				usedFor: 'Self-hosted fonts',
			},
			{
				name: 'Pixelarticons',
				author: 'Gerrit Halfmann',
				url: 'https://pixelarticons.com',
				usedFor: 'Sidebar icons',
			},
		],
	},
];

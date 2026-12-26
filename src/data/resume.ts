export type Download = { label: string; href: string };

export type Education = {
	school: string;
	degree: string;
	date: string;
	coursework: string[];
};

export type Experience = {
	org: string;
	role: string;
	dates: string;
	bullets: string[];
};

export const downloads: Download[] = [
	{
		label: 'Software Engineering Resume',
		href: '/resume/Izak_Puente_Zavala_Software_Engineer_Resume.pdf',
	},
	{
		label: 'Data Science Resume',
		href: '/resume/Izak_Puente_Zavala_Data_Science_Resume.pdf',
	},
	{
		label: 'Math Tutor Resume',
		href: '/resume/Izak_Puente_Zavala_Math_Tutor_Resume.pdf',
	},
];

export const education: Education = {
	school: 'California State University, Sacramento',
	degree: 'B.S. Computer Science & B.A. Applied Mathematics',
	date: 'Dec 2026',
	coursework: [
		'Data Structures & Algorithms',
		'Operating Systems',
		'Computer Security',
		'Data Analytics & Mining',
		'Applied Linear Algebra',
		'Differential Equations',
		'Probability & Statistics',
	],
};

export const experience: Experience[] = [
	{
		org: 'University Union, Sacramento State',
		role: 'Student Services',
		dates: 'Feb 2022 – Present',
		bullets: [
			'Received the "Students Providing Exemplary Customer Service" award',
			"Coordinated PHLAGLEBLAST, the Union's annual open house, as one of three summer leads for three years",
			"Managed exhibition records for the Art Gallery's Student Purchase Award",
		],
	},
	{
		org: "RFDC Children's Defense Fund Freedom School",
		role: 'Servant Leader Intern',
		dates: 'Feb – Jul 2025',
		bullets: [
			'Mentored and taught a classroom of 8+ elementary students through a summer literacy program',
			'Designed and led an original hands-on STEM unit where students built and launched bottle rockets',
		],
	},
	{
		org: 'Private & Math Tutor Buddies, Sacramento State',
		role: 'Math Tutor',
		dates: '2020 – 2025',
		bullets: [
			'Tutored AP Calculus, calculus, and statistics 1:1 on professor recommendations',
			'Tutored bilingual high school students in English and Spanish with individualized learning plans',
		],
	},
];

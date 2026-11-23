export const paths = {
	auth: {
		register: '/auth/register',
		login: '/auth/login',
		refresh: '/auth/refresh',
		me: '/auth/me',
		logout: '/auth/logout',
	},
	equipment: '/equipments',
	muscleGroup: '/muscle-group',
	exercise: '/exercises',
} as const;

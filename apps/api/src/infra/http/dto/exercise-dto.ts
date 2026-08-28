import z from 'zod';

export const ExerciseCreateDto = z.object({
	name: z.string('O nome precisa ser uma string').min(1, 'O nome é obrigatório'),
	isCustomized: z.boolean('A customização é obrigatória'),
	equipmentId: z.string('O ID do equipamento precisa ser uma string').min(1, 'O ID do equipamento é obrigatório'),
	muscleGroupsIds: z
		.array(z.string('O ID de grupo muscular deve ser uma string'))
		.nonempty('O exercício, precisa está ligado a pelo menos um grupo muscular'),
});

export const ExerciseResponseDto = z.object({
	id: z.string(),
	name: z.string(),
	equipment: z.object({
		id: z.string(),
		name: z.string(),
		createdAt: z.date(),
		updatedAt: z.date(),
	}),
	muscleGroups: z.array(
		z.object({
			id: z.string(),
			name: z.string(),
			createdAt: z.date(),
			updatedAt: z.date(),
		}),
	),
	createdAt: z.date(),
	updatedAt: z.date(),
});

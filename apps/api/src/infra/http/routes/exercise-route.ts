import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import type CreateExercise from '@/application/use-case/create-exercise.js';
import { paths } from '@/infra/config/path.js';
import { jwtVerify } from '../decorators/jwt-verify.js';
import { ExerciseCreateDto, ExerciseResponseDto } from '../dto/exercise-dto.js';

export default class ExerciseRoute {
	constructor(
		private readonly fastify: FastifyInstance,
		private readonly createExercise: CreateExercise,
	) {}

	async create() {
		this.fastify.withTypeProvider<ZodTypeProvider>().route({
			method: 'POST',
			url: paths.exercise,
			schema: {
				body: ExerciseCreateDto,
				response: {
					201: ExerciseResponseDto,
				},
			},
			preHandler: jwtVerify,
			handler: async (request, reply) => {
				const { body, user } = request;

				const exercise = await this.createExercise.execute({
					name: body.name,
					isCustomized: body.isCustomized,
					userId: user.id,
					imgUrl: null,
					type: body.type,
					equipmentId: body.equipmentId,
					muscleGroupsIds: body.muscleGroupsIds,
				});

				return reply.code(201).send(exercise);
			},
		});
	}
}

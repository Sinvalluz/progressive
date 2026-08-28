import type { FastifyInstance } from 'fastify';
import CreateExercise from '@/application/use-case/create-exercise.js';
import { prisma } from '@/infra/db/prisma.js';
import PrismaEquipmentRepository from '@/infra/db/prisma-equipment-repository.js';
import PrismaExerciseRepository from '@/infra/db/prisma-exercise-repository.js';
import PrismaMuscleGroupRepository from '@/infra/db/prisma-muscle-group-repository.js';
import ExerciseRoute from '../routes/exercise-route.js';

export default function exercisePlugin(fastifyInstance: FastifyInstance) {
	const exerciseRepository = new PrismaExerciseRepository(prisma);
	const equipmentRepository = new PrismaEquipmentRepository(prisma);
	const muscleGroupRepository = new PrismaMuscleGroupRepository(prisma);
	const createExercise = new CreateExercise(exerciseRepository, equipmentRepository, muscleGroupRepository);

	const exerciseRoute = new ExerciseRoute(fastifyInstance, createExercise);

	exerciseRoute.create();
}

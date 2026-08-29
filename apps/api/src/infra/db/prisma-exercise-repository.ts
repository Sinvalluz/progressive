import { Equipment } from '@/domain/equipment/equipment.js';
import { Exercise } from '@/domain/exercise/exercise.js';
import type { ExerciseRepository } from '@/domain/exercise/exercise-repository.js';
import type { PrismaClient } from '../../../generated/prisma/client.js';

export default class PrismaExerciseRepository implements ExerciseRepository {
	constructor(private readonly prismaClient: PrismaClient) {}

	async create(exercise: Exercise): Promise<Exercise> {
		const exerciseCreated = await this.prismaClient.exercise.create({
			data: {
				id: exercise.id,
				name: exercise.name,
				isCustomized: exercise.isCustomized,
				userID: exercise.userId,
				type: exercise.type,
				imgUrl: exercise.imgUrl,
				equipmentId: exercise.equipment.id,
				createdAt: exercise.createdAt,
				updatedAt: exercise.updatedAt,
				muscleGroups: {
					create: exercise.muscleGroups.map((muscleGroup) => {
						return { muscleGroup: { connect: { id: muscleGroup.id } } };
					}),
				},
			},
			include: {
				muscleGroups: true,
				equipment: true,
			},
		});

		const muscleGroup = await this.prismaClient.muscleGroup.findMany({
			where: {
				id: { in: exerciseCreated.muscleGroups.map((muscleGroup) => muscleGroup.muscleGroupId) },
			},
		});

		return new Exercise(
			exerciseCreated.id,
			exerciseCreated.name,
			exerciseCreated.isCustomized,
			exerciseCreated.userID,
			exerciseCreated.type,
			exerciseCreated.imgUrl,
			new Equipment(
				exerciseCreated.equipment.id,
				exerciseCreated.equipment.name,
				exerciseCreated.equipment.createdAt,
				exerciseCreated.equipment.updatedAt,
			),
			muscleGroup,
			exerciseCreated.createdAt,
			exerciseCreated.updatedAt,
		);
	}

	async findByName(name: string): Promise<Exercise | null> {
		const exercise = await this.prismaClient.exercise.findUnique({
			where: { name },
			include: {
				equipment: true,
				muscleGroups: true,
			},
		});

		if (!exercise) return null;

		const muscleGroup = await this.prismaClient.muscleGroup.findMany({
			where: {
				id: { in: exercise.muscleGroups.map((muscleGroup) => muscleGroup.muscleGroupId) },
			},
		});

		return new Exercise(
			exercise.id,
			exercise.name,
			exercise.isCustomized,
			exercise.userID,
			exercise.type,
			exercise.imgUrl,
			new Equipment(
				exercise.equipment.id,
				exercise.equipment.name,
				exercise.equipment.createdAt,
				exercise.equipment.updatedAt,
			),
			muscleGroup,
			exercise.createdAt,
			exercise.updatedAt,
		);
	}
}

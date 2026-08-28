import { randomUUID } from 'node:crypto';
import type { EquipmentRepository } from '@/domain/equipment/equipment-repository.js';
import { Exercise } from '@/domain/exercise/exercise.js';
import type { ExerciseRepository } from '@/domain/exercise/exercise-repository.js';
import type { MuscleGroupRepository } from '@/domain/muscle-group/muscle-group-repository.js';
import { EquipmentNotFound } from '../erros/equipment-not-found.js';
import { ExerciseAlreadyExists } from '../erros/exercise-already-exists.js';
import { MuscleGroupNotFound } from '../erros/muscle-group-not-found.js';
import type { UseCase } from './use-case.js';

type CreateExerciseInput = {
	name: string;
	isCustomized: boolean;
	userId: string | null;
	equipmentId: string;
	muscleGroupsIds: string[];
};
type CreateExerciseOutput = {
	id: string;
	name: string;
	isCustomized: boolean;
	userId: string | null;
	equipment: {
		id: string;
		name: string;
		createdAt: Date;
		updatedAt: Date;
	};
	muscleGroups: {
		id: string;
		name: string;
		createdAt: Date;
		updatedAt: Date;
	}[];
	createdAt: Date;
	updatedAt: Date;
};

export default class CreateExercise implements UseCase<CreateExerciseInput, CreateExerciseOutput> {
	constructor(
		private readonly exerciseRepository: ExerciseRepository,
		private readonly equipmentRepository: EquipmentRepository,
		private readonly muscleGroupRepository: MuscleGroupRepository,
	) {}

	async execute(input: CreateExerciseInput): Promise<CreateExerciseOutput> {
		const exerciseExists = await this.exerciseRepository.findByName(input.name);

		if (exerciseExists) throw new ExerciseAlreadyExists();

		const equipment = await this.equipmentRepository.findById(input.equipmentId);

		if (!equipment) throw new EquipmentNotFound();

		const muscleGroups = await this.muscleGroupRepository.findManyByIds(input.muscleGroupsIds);

		if (!muscleGroups) throw new MuscleGroupNotFound();

		const exercise = new Exercise(
			randomUUID(),
			input.name.trim().toLowerCase(),
			input.isCustomized,
			input.userId,
			equipment,
			muscleGroups,
			new Date(),
			new Date(),
		);

		return await this.exerciseRepository.create(exercise);
	}
}

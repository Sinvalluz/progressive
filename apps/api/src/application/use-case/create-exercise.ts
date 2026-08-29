import { randomUUID } from 'node:crypto';
import type { EquipmentRepository } from '@/domain/equipment/equipment-repository.js';
import { Exercise, type ExerciseType } from '@/domain/exercise/exercise.js';
import type { ExerciseRepository } from '@/domain/exercise/exercise-repository.js';
import type { MuscleGroupRepository } from '@/domain/muscle-group/muscle-group-repository.js';
import { EquipmentNotFound } from '../erros/equipment-not-found.js';
import { ExerciseAlreadyExists } from '../erros/exercise-already-exists.js';
import { MuscleGroupNotFound } from '../erros/muscle-group-not-found.js';
import type { UseCase } from './use-case.js';

type CreateExerciseInput = {
	name: string;
	type: ExerciseType;
	isCustomized: boolean;
	imgUrl: string | null;
	equipmentId: string;
	muscleGroupsIds: string[];
	userId: string | null;
};

type CreateExerciseOutput = Exercise;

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
			input.type,
			input.imgUrl,
			equipment,
			muscleGroups,
			new Date(),
			new Date(),
		);

		return await this.exerciseRepository.create(exercise);
	}
}

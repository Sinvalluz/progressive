import type { Equipment } from '../equipment/equipment.js';
import type MuscleGroup from '../muscle-group/muscle-group.js';

export type ExerciseType =
	| 'WEIGHT_AND_REPS'
	| 'REPS_ONLY'
	| 'BODYWEIGHT_WITH_WEIGHT'
	| 'ASSISTED_BODYWEIGHT'
	| 'DURATION'
	| 'WEIGHT_AND_DURATION'
	| 'DISTANCE_AND_DURATION'
	| 'WEIGHT_AND_DISTANCE';

export class Exercise {
	constructor(
		readonly id: string,
		readonly name: string,
		readonly isCustomized: boolean,
		readonly userId: string | null,
		readonly type: ExerciseType,
		readonly imgUrl: string | null,
		readonly equipment: Equipment,
		readonly muscleGroups: MuscleGroup[],
		readonly createdAt: Date,
		readonly updatedAt: Date,
	) {}
}

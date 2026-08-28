import type { Equipment } from '../equipment/equipment.js';
import type MuscleGroup from '../muscle-group/muscle-group.js';

export class Exercise {
	constructor(
		readonly id: string,
		readonly name: string,
		readonly isCustomized: boolean,
		readonly userId: string | null,
		readonly equipment: Equipment,
		readonly muscleGroups: MuscleGroup[],
		readonly createdAt: Date,
		readonly updatedAt: Date,
	) {}
}

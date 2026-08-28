import type { Exercise } from './exercise.js';

export interface ExerciseRepository {
	create(exercise: Exercise): Promise<Exercise>;
	findByName(name: string): Promise<Exercise | null>;
}

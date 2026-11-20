import AppError from './app-error.js';

export class ExerciseAlreadyExists extends AppError {
	constructor() {
		super(409, 'EXERCISE_ALREADY_EXISTS', 'O exercício informado já existe. Tente outro exercício.');
	}
}

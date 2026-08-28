import AppError from './app-error.js';

export class ExerciseAlreadyExists extends AppError {
	constructor() {
		super(409, 'O exercício informado já existe. Tente outro exercício.');
	}
}

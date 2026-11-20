import AppError from './app-error.js';

export class MuscleGroupNotFound extends AppError {
	constructor() {
		super(404, 'MUSCLE_GROUP_NOT_FOUND', 'O grupo muscular não foi encontrado');
	}
}

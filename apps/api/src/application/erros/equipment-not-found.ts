import AppError from './app-error.js';

export class EquipmentNotFound extends AppError {
	constructor() {
		super(404, 'EQUIPMENT_NOT_FOUND', 'O equipamento não foi encontrado');
	}
}

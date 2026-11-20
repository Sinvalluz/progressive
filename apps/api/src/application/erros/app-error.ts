export default class AppError extends Error {
	constructor(
		readonly statusCode: number,
		readonly code: string,
		readonly message: string,
	) {
		super(message);
	}
}

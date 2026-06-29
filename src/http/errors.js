export class AppError extends Error {
  constructor(statusCode, code, message) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

export const notFoundError = (path) => new AppError(404, 'NOT_FOUND', `Route not found: ${path}`);

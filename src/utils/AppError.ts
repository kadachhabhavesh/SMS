export class AppError extends Error {
  public statusCode: number;
  public errors?: any;

  constructor(
    message: string,
    statusCode: number,
    errors?: any
  ) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;

    // Maintain proper stack trace (V8 only)
    Error.captureStackTrace(this, this.constructor);
  }
}

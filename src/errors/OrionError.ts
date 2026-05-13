import { OrionErrorCode } from './errorCodes';

/**
 * Custom error class for all Orion SDK related errors.
 */
export class OrionError extends Error {
  public readonly code: OrionErrorCode;
  public readonly details?: any;

  constructor(code: OrionErrorCode, message: string, details?: any) {
    super(message);
    this.name = 'OrionError';
    this.code = code;
    this.details = details;

    // Ensure proper prototype chain for inheritance
    Object.setPrototypeOf(this, OrionError.prototype);
  }

  /**
   * Helper to create an OrionError from an unknown error.
   */
  public static from(error: any, code: OrionErrorCode = OrionErrorCode.INTERNAL_ERROR): OrionError {
    if (error instanceof OrionError) {
      return error;
    }

    const message = error instanceof Error ? error.message : String(error);
    return new OrionError(code, message, error);
  }

  /**
   * Formats the error for logging.
   */
  public toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      details: this.details,
    };
  }
}

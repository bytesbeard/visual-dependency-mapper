// Custom error types for better error handling

export class DependencyMapperError extends Error {
  constructor(
    message: string,
    public readonly code: ErrorCode,
    public readonly details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'DependencyMapperError';
    Object.setPrototypeOf(this, DependencyMapperError.prototype);
  }
}

export type ErrorCode =
  | 'PARSE_ERROR'
  | 'NETWORK_ERROR'
  | 'INVALID_PACKAGE'
  | 'CIRCULAR_DEPENDENCY'
  | 'VERSION_CONFLICT'
  | 'API_ERROR'
  | 'RENDER_ERROR'
  | 'EXPORT_ERROR'
  | 'VALIDATION_ERROR'
  | 'UNKNOWN_ERROR';

export class ParseError extends DependencyMapperError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'PARSE_ERROR', details);
    this.name = 'ParseError';
  }
}

export class NetworkError extends DependencyMapperError {
  constructor(
    message: string,
    public readonly statusCode?: number,
    details?: Record<string, unknown>
  ) {
    super(message, 'NETWORK_ERROR', { ...details, statusCode });
    this.name = 'NetworkError';
  }
}

export class ValidationError extends DependencyMapperError {
  constructor(
    message: string,
    public readonly field?: string,
    details?: Record<string, unknown>
  ) {
    super(message, 'VALIDATION_ERROR', { ...details, field });
    this.name = 'ValidationError';
  }
}

export class ApiError extends DependencyMapperError {
  constructor(
    message: string,
    public readonly service: 'npm' | 'snyk' | 'github',
    public readonly statusCode?: number,
    details?: Record<string, unknown>
  ) {
    super(message, 'API_ERROR', { ...details, service, statusCode });
    this.name = 'ApiError';
  }
}

export function isErrorCode(code: string): code is ErrorCode {
  const validCodes: ErrorCode[] = [
    'PARSE_ERROR',
    'NETWORK_ERROR',
    'INVALID_PACKAGE',
    'CIRCULAR_DEPENDENCY',
    'VERSION_CONFLICT',
    'API_ERROR',
    'RENDER_ERROR',
    'EXPORT_ERROR',
    'VALIDATION_ERROR',
    'UNKNOWN_ERROR',
  ];
  return validCodes.includes(code as ErrorCode);
}

export function wrapError(error: unknown, fallbackCode: ErrorCode = 'UNKNOWN_ERROR'): DependencyMapperError {
  if (error instanceof DependencyMapperError) {
    return error;
  }
  
  if (error instanceof Error) {
    return new DependencyMapperError(error.message, fallbackCode, {
      originalError: error.name,
      stack: error.stack,
    });
  }
  
  return new DependencyMapperError(
    String(error),
    fallbackCode,
    { originalValue: error }
  );
}

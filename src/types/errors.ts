/**
 * Visual Dependency Mapper - Error Handling
 * 
 * Custom error types and utilities for consistent error handling
 * across the dependency mapping system.
 * 
 * @packageDocumentation
 */

/**
 * Error codes for categorizing different failure modes
 */
export enum DependencyMapperErrorCode {
  // Parse errors (1xx)
  INVALID_PACKAGE_JSON = 'E100',
  INVALID_LOCK_FILE = 'E101',
  CIRCULAR_DEPENDENCY = 'E102',
  UNSUPPORTED_FORMAT = 'E103',
  
  // Network errors (2xx)
  NETWORK_TIMEOUT = 'E200',
  API_RATE_LIMITED = 'E201',
  API_UNAUTHORIZED = 'E202',
  API_UNAVAILABLE = 'E203',
  REGISTRY_ERROR = 'E204',
  
  // Validation errors (3xx)
  INVALID_SEMVER = 'E300',
  MISSING_DEPENDENCY = 'E301',
  VERSION_CONFLICT = 'E302',
  INVALID_CONFIG = 'E303',
  
  // Render errors (4xx)
  CANVAS_INIT_FAILED = 'E400',
  WEBGL_UNAVAILABLE = 'E401',
  MEMORY_EXCEEDED = 'E402',
  RENDER_TIMEOUT = 'E403',
  
  // General errors (5xx)
  UNKNOWN_ERROR = 'E500',
  INTERNAL_ERROR = 'E501',
  NOT_IMPLEMENTED = 'E502',
}

/**
 * Human-readable error messages for each error code
 */
const ERROR_MESSAGES: Record<DependencyMapperErrorCode, string> = {
  [DependencyMapperErrorCode.INVALID_PACKAGE_JSON]: 'The package.json file is invalid or malformed',
  [DependencyMapperErrorCode.INVALID_LOCK_FILE]: 'The lock file (package-lock.json or yarn.lock) is invalid',
  [DependencyMapperErrorCode.CIRCULAR_DEPENDENCY]: 'A circular dependency was detected in the dependency tree',
  [DependencyMapperErrorCode.UNSUPPORTED_FORMAT]: 'The file format is not supported',
  [DependencyMapperErrorCode.NETWORK_TIMEOUT]: 'The network request timed out',
  [DependencyMapperErrorCode.API_RATE_LIMITED]: 'API rate limit exceeded. Please try again later',
  [DependencyMapperErrorCode.API_UNAUTHORIZED]: 'API authentication failed. Check your credentials',
  [DependencyMapperErrorCode.API_UNAVAILABLE]: 'The API service is currently unavailable',
  [DependencyMapperErrorCode.REGISTRY_ERROR]: 'Failed to communicate with the package registry',
  [DependencyMapperErrorCode.INVALID_SEMVER]: 'Invalid semantic version string',
  [DependencyMapperErrorCode.MISSING_DEPENDENCY]: 'A required dependency could not be found',
  [DependencyMapperErrorCode.VERSION_CONFLICT]: 'Conflicting version requirements detected',
  [DependencyMapperErrorCode.INVALID_CONFIG]: 'Invalid configuration provided',
  [DependencyMapperErrorCode.CANVAS_INIT_FAILED]: 'Failed to initialize the rendering canvas',
  [DependencyMapperErrorCode.WEBGL_UNAVAILABLE]: 'WebGL is not available in this environment',
  [DependencyMapperErrorCode.MEMORY_EXCEEDED]: 'Memory limit exceeded while rendering',
  [DependencyMapperErrorCode.RENDER_TIMEOUT]: 'Rendering took too long and was cancelled',
  [DependencyMapperErrorCode.UNKNOWN_ERROR]: 'An unknown error occurred',
  [DependencyMapperErrorCode.INTERNAL_ERROR]: 'An internal error occurred',
  [DependencyMapperErrorCode.NOT_IMPLEMENTED]: 'This feature is not yet implemented',
};

/**
 * Base error class for all dependency mapper errors
 */
export class DependencyMapperError extends Error {
  public readonly code: DependencyMapperErrorCode;
  public readonly timestamp: Date;
  public readonly context?: Record<string, unknown>;

  constructor(
    code: DependencyMapperErrorCode,
    message?: string,
    context?: Record<string, unknown>
  ) {
    const errorMessage = message || ERROR_MESSAGES[code];
    super(errorMessage);
    
    this.name = 'DependencyMapperError';
    this.code = code;
    this.timestamp = new Date();
    this.context = context;
    
    // Maintains proper stack trace in V8 environments
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DependencyMapperError);
    }
  }

  /**
   * Returns a JSON-serializable representation of the error
   */
  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      timestamp: this.timestamp.toISOString(),
      context: this.context,
      stack: this.stack,
    };
  }
}

/**
 * Error thrown when parsing dependency files fails
 */
export class ParseError extends DependencyMapperError {
  public readonly filePath?: string;
  public readonly line?: number;
  public readonly column?: number;

  constructor(
    code: DependencyMapperErrorCode,
    message?: string,
    options?: {
      filePath?: string;
      line?: number;
      column?: number;
      context?: Record<string, unknown>;
    }
  ) {
    super(code, message, options?.context);
    this.name = 'ParseError';
    this.filePath = options?.filePath;
    this.line = options?.line;
    this.column = options?.column;
  }

  /**
   * Returns a formatted location string if available
   */
  getLocation(): string | null {
    if (!this.filePath) return null;
    
    let location = this.filePath;
    if (this.line !== undefined) {
      location += `:${this.line}`;
      if (this.column !== undefined) {
        location += `:${this.column}`;
      }
    }
    return location;
  }
}

/**
 * Error thrown when network operations fail
 */
export class NetworkError extends DependencyMapperError {
  public readonly statusCode?: number;
  public readonly url?: string;
  public readonly retryAfter?: number;

  constructor(
    code: DependencyMapperErrorCode,
    message?: string,
    options?: {
      statusCode?: number;
      url?: string;
      retryAfter?: number;
      context?: Record<string, unknown>;
    }
  ) {
    super(code, message, options?.context);
    this.name = 'NetworkError';
    this.statusCode = options?.statusCode;
    this.url = options?.url;
    this.retryAfter = options?.retryAfter;
  }
}

/**
 * Error thrown when validation fails
 */
export class ValidationError extends DependencyMapperError {
  public readonly field?: string;
  public readonly expectedType?: string;
  public readonly receivedValue?: unknown;

  constructor(
    code: DependencyMapperErrorCode,
    message?: string,
    options?: {
      field?: string;
      expectedType?: string;
      receivedValue?: unknown;
      context?: Record<string, unknown>;
    }
  ) {
    super(code, message, options?.context);
    this.name = 'ValidationError';
    this.field = options?.field;
    this.expectedType = options?.expectedType;
    this.receivedValue = options?.receivedValue;
  }
}

/**
 * Error thrown when rendering fails
 */
export class RenderError extends DependencyMapperError {
  public readonly nodeCount?: number;
  public readonly memoryUsage?: number;

  constructor(
    code: DependencyMapperErrorCode,
    message?: string,
    options?: {
      nodeCount?: number;
      memoryUsage?: number;
      context?: Record<string, unknown>;
    }
  ) {
    super(code, message, options?.context);
    this.name = 'RenderError';
    this.nodeCount = options?.nodeCount;
    this.memoryUsage = options?.memoryUsage;
  }
}

/**
 * Checks if an error is retryable (transient failure)
 */
export function isRetryableError(error: unknown): boolean {
  if (!(error instanceof DependencyMapperError)) {
    return false;
  }
  
  const retryableCodes = new Set([
    DependencyMapperErrorCode.NETWORK_TIMEOUT,
    DependencyMapperErrorCode.API_RATE_LIMITED,
    DependencyMapperErrorCode.API_UNAVAILABLE,
    DependencyMapperErrorCode.REGISTRY_ERROR,
  ]);
  
  return retryableCodes.has(error.code);
}

/**
 * Formats an error for user display
 */
export function formatErrorForUser(error: unknown): string {
  if (error instanceof DependencyMapperError) {
    const location = error instanceof ParseError ? error.getLocation() : null;
    const prefix = location ? `[${location}] ` : '';
    return `${prefix}${error.message} (${error.code})`;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An unexpected error occurred';
}

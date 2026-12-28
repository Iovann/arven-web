/**
 * Standard response envelope emitted by the NestJS platform API (`ResponseInterceptor`).
 */
export interface ApiEnvelope<T> {
  statusCode: number;
  data: T;
}

/**
 * Standard validation/error payload emitted by NestJS (`CustomValidationPipe` / filters).
 */
export interface ApiErrorPayload {
  message?: string | string[];
  errors?: Record<string, unknown>;
}

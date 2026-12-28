import type { ApiEnvelope, ApiErrorPayload } from '@/types/api.types';
import { getApiBaseUrl } from './env';

const REFRESH_PATH = '/auth/refresh';

/**
 * Typed HTTP error raised by `apiRequest` without exposing personal learner data.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: Record<string, unknown> | undefined;
  readonly requestId: string | undefined;

  constructor(
    status: number,
    message: string,
    options?: {
      fieldErrors?: Record<string, unknown>;
      requestId?: string;
    },
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = options?.fieldErrors;
    this.requestId = options?.requestId;
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  /** Set to `true` only for endpoints returning raw payloads without `{ statusCode, data }`. */
  raw?: boolean;
  /** Set to `true` for public auth calls where a 401 should not trigger token refresh. */
  skipAuthRefresh?: boolean;
}

interface InternalRequestOptions extends ApiRequestOptions {
  retried?: boolean;
}

type UnauthorizedHandler = () => void;

let refreshPromise: Promise<boolean> | null = null;
let unauthorizedHandler: UnauthorizedHandler | null = null;

/**
 * Registers a callback executed once when a refresh attempt fails and the session ends.
 */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  unauthorizedHandler = handler;
}

/**
 * Clears in-flight refresh state and unauthorized handler (for test isolation).
 */
export function resetAuthRefreshState(): void {
  refreshPromise = null;
  unauthorizedHandler = null;
}

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalizedPath}`;
}

function extractErrorMessage(payload: ApiErrorPayload | null, status: number): string {
  if (!payload?.message) {
    return `HTTP ${status}`;
  }
  if (Array.isArray(payload.message)) {
    return payload.message.join(', ');
  }
  return payload.message;
}

function isEnvelope<T>(value: unknown): value is ApiEnvelope<T> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'statusCode' in value &&
    'data' in value
  );
}

/**
 * Single-flight refresh mutex: concurrent 401 responses share one `POST /auth/refresh`
 * call so single-use refresh token rotation in NestJS never invalidates parallel requests.
 */
async function refreshSession(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch(buildUrl(REFRESH_PATH), {
      method: 'POST',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

/**
 * Centralized fetch wrapper for the ARVEN NestJS 12 platform API.
 *
 * - Always sends cookies (`credentials: 'include'`).
 * - Coordinates concurrent 401 responses through a single-flight refresh mutex.
 * - Unwraps `{ statusCode, data }` envelopes emitted by `ResponseInterceptor`.
 * - Converts `CustomValidationPipe` errors into a typed `ApiError`.
 * - Never logs payloads or personal learner data.
 */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  return executeRequest<T>(path, options);
}

async function executeRequest<T>(
  path: string,
  options: InternalRequestOptions,
): Promise<T> {
  const {
    body,
    headers,
    raw = false,
    skipAuthRefresh = false,
    retried = false,
    ...rest
  } = options;

  const resolvedHeaders = new Headers(headers);

  let serializedBody: BodyInit | undefined;
  if (body instanceof FormData || typeof body === 'string' || body instanceof Blob) {
    serializedBody = body;
  } else if (body !== undefined) {
    if (!resolvedHeaders.has('Content-Type')) {
      resolvedHeaders.set('Content-Type', 'application/json');
    }
    serializedBody = JSON.stringify(body);
  }

  if (!resolvedHeaders.has('Accept')) {
    resolvedHeaders.set('Accept', 'application/json');
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(buildUrl(normalizedPath), {
    ...rest,
    headers: resolvedHeaders,
    body: serializedBody,
    credentials: rest.credentials ?? 'include',
  });

  if (
    response.status === 401 &&
    !skipAuthRefresh &&
    !retried &&
    normalizedPath !== REFRESH_PATH &&
    typeof window !== 'undefined'
  ) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return executeRequest<T>(normalizedPath, { ...options, retried: true });
    }
    unauthorizedHandler?.();
  }

  const requestId = response.headers.get('x-request-id') ?? undefined;
  const contentType = response.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');

  if (!response.ok) {
    const errorPayload = isJson
      ? ((await response.json().catch(() => null)) as ApiErrorPayload | null)
      : null;
    throw new ApiError(response.status, extractErrorMessage(errorPayload, response.status), {
      fieldErrors: errorPayload?.errors,
      requestId,
    });
  }

  if (response.status === 204 || !isJson) {
    return undefined as T;
  }

  const json: unknown = await response.json();
  if (!raw && isEnvelope<T>(json)) {
    return json.data;
  }

  return json as T;
}

import { ApiError } from './api-client';
import { getApiBaseUrl } from './env';

export interface SseStreamOptions<T> {
  path: string;
  method?: 'GET' | 'POST';
  body?: unknown;
  headers?: HeadersInit;
  signal: AbortSignal;
  onEvent: (event: T) => void;
  onDone?: () => void;
}

function buildUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalizedPath}`;
}

/**
 * Parses one complete SSE frame (`data:` lines joined with `\n`).
 * Returns `null` for comments or empty keep-alive frames.
 */
function extractFrameData(frame: string): string | null {
  const dataLines: string[] = [];

  for (const rawLine of frame.split('\n')) {
    const line = rawLine.replace(/\r$/, '');
    if (line.startsWith('data:')) {
      dataLines.push(line.slice(5).trimStart());
    }
  }

  return dataLines.length > 0 ? dataLines.join('\n') : null;
}

/**
 * Streams Server-Sent Events from NestJS `@Sse()` / streaming endpoints with cookie auth
 * and strict `AbortSignal` cleanup so closing a tab stops upstream AI token usage immediately.
 * Never logs streamed content or personal learner data.
 */
export async function streamSse<T>(options: SseStreamOptions<T>): Promise<void> {
  const { path, method = 'GET', body, headers, signal, onEvent, onDone } = options;
  const resolvedHeaders = new Headers(headers);
  resolvedHeaders.set('Accept', 'text/event-stream');

  let serializedBody: string | undefined;
  if (body !== undefined) {
    if (!resolvedHeaders.has('Content-Type')) {
      resolvedHeaders.set('Content-Type', 'application/json');
    }
    serializedBody = JSON.stringify(body);
  }

  let response: Response;
  try {
    response = await fetch(buildUrl(path), {
      method,
      headers: resolvedHeaders,
      body: serializedBody,
      credentials: 'include',
      signal,
    });
  } catch (error) {
    if (signal.aborted) {
      return;
    }
    throw error;
  }

  if (!response.ok) {
    throw new ApiError(response.status, `SSE HTTP ${response.status}`, {
      requestId: response.headers.get('x-request-id') ?? undefined,
    });
  }

  const reader = response.body?.getReader();
  if (!reader) {
    onDone?.();
    return;
  }

  const decoder = new TextDecoder();
  let buffer = '';

  const cancelOnAbort = () => {
    void reader.cancel().catch(() => undefined);
  };
  signal.addEventListener('abort', cancelOnAbort, { once: true });

  try {
    while (!signal.aborted) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }

      buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

      let boundaryIndex = buffer.indexOf('\n\n');
      while (boundaryIndex !== -1) {
        const frame = buffer.slice(0, boundaryIndex);
        buffer = buffer.slice(boundaryIndex + 2);

        const data = extractFrameData(frame);
        if (data === '[DONE]') {
          onDone?.();
          return;
        }
        if (data !== null) {
          onEvent(JSON.parse(data) as T);
        }

        boundaryIndex = buffer.indexOf('\n\n');
      }
    }

    if (!signal.aborted) {
      const trailing = extractFrameData(buffer);
      if (trailing !== null && trailing !== '[DONE]') {
        onEvent(JSON.parse(trailing) as T);
      }
      onDone?.();
    }
  } catch (error) {
    if (signal.aborted) {
      return;
    }
    throw error;
  } finally {
    signal.removeEventListener('abort', cancelOnAbort);
    await reader.cancel().catch(() => undefined);
  }
}

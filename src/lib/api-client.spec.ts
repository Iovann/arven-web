import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ApiError,
  apiRequest,
  resetAuthRefreshState,
  setUnauthorizedHandler,
} from './api-client';

describe('apiRequest', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
    resetAuthRefreshState();
  });

  afterEach(() => {
    resetAuthRefreshState();
    vi.unstubAllGlobals();
  });

  it('unwraps NestJS { statusCode, data } envelopes and includes credentials', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          statusCode: 200,
          data: { status: 'ok', service: 'arven-api' },
        }),
        {
          status: 200,
          headers: { 'content-type': 'application/json' },
        },
      ),
    );

    const result = await apiRequest<{ status: string; service: string }>('/health');

    expect(result).toEqual({ status: 'ok', service: 'arven-api' });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/v1/health',
      expect.objectContaining({
        credentials: 'include',
      }),
    );
  });

  it('maps NestJS CustomValidationPipe errors into typed ApiError', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          message: 'Validation failed',
          errors: { email: 'email must be an email' },
        }),
        {
          status: 400,
          headers: {
            'content-type': 'application/json',
            'x-request-id': 'req-123',
          },
        },
      ),
    );

    await expect(
      apiRequest('/auth/otp', {
        method: 'POST',
        body: { email: 'bad' },
        skipAuthRefresh: true,
      }),
    ).rejects.toMatchObject({
      name: 'ApiError',
      status: 400,
      message: 'Validation failed',
      fieldErrors: { email: 'email must be an email' },
      requestId: 'req-123',
    } satisfies Partial<ApiError>);
  });

  it('supports raw endpoints without envelope unwrapping', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ statusCode: 200, data: 'literal' }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );

    const result = await apiRequest<{ statusCode: number; data: string }>('/raw', {
      raw: true,
    });

    expect(result).toEqual({ statusCode: 200, data: 'literal' });
  });

  it('shares a single /auth/refresh call across concurrent 401 responses and replays all requests', async () => {
    const fetchMock = vi.mocked(fetch);
    let refreshCount = 0;
    const seen = new Map<string, number>();

    fetchMock.mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/auth/refresh')) {
        refreshCount += 1;
        await new Promise((resolve) => setTimeout(resolve, 25));
        return new Response(JSON.stringify({ statusCode: 200, data: { ok: true } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        });
      }

      const attempt = (seen.get(url) ?? 0) + 1;
      seen.set(url, attempt);
      if (attempt === 1) {
        return new Response(JSON.stringify({ message: 'Unauthorized' }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ statusCode: 200, data: { url } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    });

    const results = await Promise.all([
      apiRequest<{ url: string }>('/a'),
      apiRequest<{ url: string }>('/b'),
      apiRequest<{ url: string }>('/c'),
    ]);

    expect(refreshCount).toBe(1);
    expect(results.map((r) => r.url)).toEqual([
      'http://localhost:3000/api/v1/a',
      'http://localhost:3000/api/v1/b',
      'http://localhost:3000/api/v1/c',
    ]);
  });

  it('invokes unauthorized handler when /auth/refresh fails', async () => {
    const fetchMock = vi.mocked(fetch);
    const onUnauthorized = vi.fn();
    setUnauthorizedHandler(onUnauthorized);

    fetchMock.mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/auth/refresh')) {
        return new Response(JSON.stringify({ message: 'Expired' }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ message: 'Unauthorized' }), {
        status: 401,
        headers: { 'content-type': 'application/json' },
      });
    });

    await expect(apiRequest('/private')).rejects.toMatchObject({
      name: 'ApiError',
      status: 401,
    });
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
  });
});

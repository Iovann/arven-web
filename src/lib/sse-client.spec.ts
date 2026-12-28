import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { streamSse } from './sse-client';

function createStream(chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
}

describe('streamSse', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('parses multi-chunk SSE frames and stops cleanly on [DONE]', async () => {
    const fetchMock = vi.mocked(fetch);
    fetchMock.mockResolvedValueOnce(
      new Response(
        createStream([
          'data: {"token":"Hel',
          'lo"}\n\n',
          ': keep-alive\n\n',
          'data: {"token":"!"}\n\ndata: [DONE]\n\ndata: {"token":"ignored"}\n\n',
        ]),
        {
          status: 200,
          headers: { 'content-type': 'text/event-stream' },
        },
      ),
    );

    const events: Array<{ token: string }> = [];
    const onDone = vi.fn();
    const controller = new AbortController();

    await streamSse<{ token: string }>({
      path: '/tutor/stream',
      method: 'POST',
      body: { sessionId: 's1' },
      signal: controller.signal,
      onEvent: (event) => events.push(event),
      onDone,
    });

    expect(events).toEqual([{ token: 'Hello' }, { token: '!' }]);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/v1/tutor/stream',
      expect.objectContaining({
        credentials: 'include',
        method: 'POST',
        signal: controller.signal,
      }),
    );
  });

  it('exits cleanly when aborted before completion', async () => {
    const fetchMock = vi.mocked(fetch);
    const controller = new AbortController();

    fetchMock.mockImplementationOnce(async (_url, init) => {
      return new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });

    const onEvent = vi.fn();
    const promise = streamSse({
      path: '/tutor/stream',
      signal: controller.signal,
      onEvent,
    });

    controller.abort();
    await expect(promise).resolves.toBeUndefined();
    expect(onEvent).not.toHaveBeenCalled();
  });
});

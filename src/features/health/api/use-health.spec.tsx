import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as apiClient from '@/lib/api-client';
import { useHealth } from './use-health';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe('useHealth', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns API health payload on success', async () => {
    vi.spyOn(apiClient, 'apiRequest').mockResolvedValueOnce({
      status: 'ok',
      service: 'arven-api',
    });

    const { result } = renderHook(() => useHealth(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual({
      status: 'ok',
      service: 'arven-api',
    });
  });

  it('exposes error state when backend is offline', async () => {
    vi.spyOn(apiClient, 'apiRequest').mockRejectedValue(
      new Error('Network error'),
    );

    const { result } = renderHook(() => useHealth(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true), {
      timeout: 3000,
    });
  });
});

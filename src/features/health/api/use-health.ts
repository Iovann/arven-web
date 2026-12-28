import { queryOptions, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/api-client';
import type { HealthStatusResponse } from '../types/health.types';
import { healthKeys } from './health.keys';

export function healthQueryOptions() {
  return queryOptions({
    queryKey: healthKeys.status(),
    queryFn: ({ signal }) =>
      apiRequest<HealthStatusResponse>('/health', { signal }),
    retry: 1,
    staleTime: 30 * 1000,
  });
}

/**
 * Queries the NestJS platform API liveness endpoint (`GET /api/v1/health`).
 */
export function useHealth() {
  return useQuery(healthQueryOptions());
}

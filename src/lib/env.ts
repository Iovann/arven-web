import { z } from 'zod';

const DEFAULT_API_URL = 'http://localhost:3000/api/v1';
const DEFAULT_APP_URL = 'http://localhost:3001';

const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default(DEFAULT_API_URL),
  NEXT_PUBLIC_APP_URL: z.url().default(DEFAULT_APP_URL),
});

type PublicEnv = z.infer<typeof publicEnvSchema>;

function parsePublicEnv(): PublicEnv {
  const result = publicEnvSchema.safeParse({
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL?.trim() || undefined,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL?.trim() || undefined,
  });

  if (!result.success) {
    const keys = result.error.issues.map((issue) => issue.path.join('.')).join(', ');
    throw new Error(`Invalid frontend environment variables: ${keys}`);
  }

  return result.data;
}

/**
 * Returns the validated NestJS platform API base URL without a trailing slash.
 */
export function getApiBaseUrl(): string {
  return parsePublicEnv().NEXT_PUBLIC_API_URL.replace(/\/+$/, '');
}

/**
 * Returns the NestJS API origin (`scheme://host[:port]`) for CSP `connect-src`.
 */
export function getApiOrigin(): string {
  return new URL(getApiBaseUrl()).origin;
}

/**
 * Returns the validated frontend public origin without a trailing slash.
 */
export function getAppUrl(): string {
  return parsePublicEnv().NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
}

import { describe, expect, it } from 'vitest';
import enMessages from '../../messages/en.json';
import frMessages from '../../messages/fr.json';
import { routing } from './routing';

function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      keys.push(...flattenKeys(value as Record<string, unknown>, path));
    } else {
      keys.push(path);
      expect(typeof value).toBe('string');
      expect((value as string).trim().length).toBeGreaterThan(0);
    }
  }

  return keys.sort();
}

describe('i18n routing and message parity', () => {
  it('uses explicit /en (default) and /fr prefixes with automatic detection', () => {
    expect(routing.locales).toEqual(['en', 'fr']);
    expect(routing.defaultLocale).toBe('en');
    expect(routing.localePrefix).toBe('always');
    expect(routing.localeDetection).toBe(true);
  });

  it('keeps en.json and fr.json key trees strictly identical and non-empty', () => {
    const enKeys = flattenKeys(enMessages);
    const frKeys = flattenKeys(frMessages);

    expect(frKeys).toEqual(enKeys);
  });
});

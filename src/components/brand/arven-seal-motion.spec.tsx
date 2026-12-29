import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArvenLoader } from './arven-loader';
import { ArvenLockupMotion } from './arven-lockup-motion';
import { ArvenSealMotion } from './arven-seal-motion';

describe('ArvenSealMotion', () => {
  it('renders the canonical K4 viewBox and three polygons across variants', () => {
    const variants = ['reveal', 'loading', 'interactive'] as const;

    variants.forEach((variant) => {
      const { container, unmount } = render(<ArvenSealMotion variant={variant} />);
      const svg = container.querySelector('svg');
      const polygons = container.querySelectorAll('polygon');

      expect(svg).not.toBeNull();
      expect(svg?.getAttribute('viewBox')).toBe('0 0 100 100');
      expect(svg?.getAttribute('aria-hidden')).toBe('true');
      expect(polygons).toHaveLength(3);
      unmount();
    });
  });

  it('exposes accessible img semantics when label is provided', () => {
    render(<ArvenSealMotion variant="reveal" label="ARVEN seal" />);

    const actualSeal = screen.getByRole('img', { name: 'ARVEN seal' });
    expect(actualSeal.getAttribute('aria-hidden')).toBeNull();
  });
});

describe('ArvenLockupMotion', () => {
  it('renders the official horizontal lockup with K4 polygons and W3 strokes', () => {
    const { container } = render(<ArvenLockupMotion />);
    const svg = container.querySelector('svg');
    const polygons = container.querySelectorAll('polygon');
    const wordmarkPaths = container.querySelectorAll('g[stroke="currentColor"] path');

    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('viewBox')).toBe('120 80 1360 320');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(polygons).toHaveLength(3);
    expect(wordmarkPaths).toHaveLength(8);
  });

  it('exposes accessible img semantics when label is provided', () => {
    render(<ArvenLockupMotion label="ARVEN logo" />);

    const actualLockup = screen.getByRole('img', { name: 'ARVEN logo' });
    expect(actualLockup.getAttribute('aria-hidden')).toBeNull();
  });
});

describe('ArvenLoader', () => {
  it('renders the one-shot lockup with the 1px rail indicator in block mode', () => {
    const { container } = render(<ArvenLoader size="lg" label="Loading..." />);

    const actualStatus = screen.getByRole('status');
    const actualSvg = container.querySelector('svg');

    expect(actualStatus.getAttribute('aria-live')).toBe('polite');
    expect(actualStatus.getAttribute('data-loader-indicator')).toBe('rail');
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(actualSvg?.getAttribute('viewBox')).toBe('120 80 1360 320');
    expect(actualSvg?.getAttribute('class')).toContain('w-72');
  });

  it('renders the compact K4 seal with calm core indicator in inline mode', () => {
    const { container } = render(<ArvenLoader size="sm" inline />);

    const actualStatus = screen.getByRole('status');
    const actualSvg = container.querySelector('svg');

    expect(actualStatus.getAttribute('data-loader-indicator')).toBe('inline-core');
    expect(actualStatus.getAttribute('class')).toContain('inline-flex');
    expect(actualSvg?.getAttribute('viewBox')).toBe('0 0 100 100');
    expect(actualSvg?.getAttribute('class')).toContain('size-5');
  });
});

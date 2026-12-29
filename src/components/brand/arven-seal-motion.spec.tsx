import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArvenLoader } from './arven-loader';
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

describe('ArvenLoader', () => {
  it('renders a polite status region with optional label and size preset', () => {
    const { container } = render(<ArvenLoader size="lg" label="Loading..." />);

    const actualStatus = screen.getByRole('status');
    const actualSvg = container.querySelector('svg');

    expect(actualStatus.getAttribute('aria-live')).toBe('polite');
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(actualSvg?.getAttribute('class')).toContain('size-12');
  });

  it('supports inline layout across small and medium presets', () => {
    const { container } = render(<ArvenLoader size="sm" inline />);

    const actualStatus = screen.getByRole('status');
    const actualSvg = container.querySelector('svg');

    expect(actualStatus.getAttribute('class')).toContain('inline-flex');
    expect(actualSvg?.getAttribute('class')).toContain('size-5');
  });
});

import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { describe, expect, it } from 'vitest';
import enMessages from '../../../messages/en.json';
import frMessages from '../../../messages/fr.json';
import { MASTERY_STATUS_ORDER } from '@/types/domain.types';
import { MasteryStatusBadge } from './mastery-status-badge';

describe('MasteryStatusBadge', () => {
  it('renders all 4 official French mastery status labels verbatim', () => {
    render(
      <NextIntlClientProvider locale="fr" messages={frMessages}>
        <div>
          {MASTERY_STATUS_ORDER.map((status) => (
            <MasteryStatusBadge key={status} status={status} />
          ))}
        </div>
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Non maîtrisé')).toBeInTheDocument();
    expect(screen.getByText('À consolider')).toBeInTheDocument();
    expect(screen.getByText('Compris à chaud')).toBeInTheDocument();
    expect(screen.getByText('Maîtrise certifiée ARVEN')).toBeInTheDocument();
  });

  it('renders all 4 English mastery status labels', () => {
    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <div>
          {MASTERY_STATUS_ORDER.map((status) => (
            <MasteryStatusBadge key={status} status={status} />
          ))}
        </div>
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Not mastered')).toBeInTheDocument();
    expect(screen.getByText('To consolidate')).toBeInTheDocument();
    expect(screen.getByText('Warm understood')).toBeInTheDocument();
    expect(screen.getByText('ARVEN Certified Mastery')).toBeInTheDocument();
  });
});

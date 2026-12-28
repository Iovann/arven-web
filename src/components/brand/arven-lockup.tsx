import { ArvenSeal } from './arven-seal';
import { ArvenWordmark } from './arven-wordmark';

export interface ArvenLockupProps {
  className?: string;
  hideWordmarkOnMobile?: boolean;
}

/**
 * Official horizontal ARVEN lockup (`K4` seal on left, `W3` wordmark on right).
 */
export function ArvenLockup({
  className,
  hideWordmarkOnMobile = false,
}: ArvenLockupProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-2.5 text-brand-ink',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <ArvenSeal className="size-5 shrink-0" />
      <ArvenWordmark
        className={hideWordmarkOnMobile ? 'hidden h-3 w-auto sm:block' : 'h-3 w-auto'}
      />
    </span>
  );
}

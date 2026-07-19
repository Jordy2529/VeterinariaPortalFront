import type { ReactNode } from 'react';

type Tone = 'success' | 'warning' | 'error' | 'neutral' | 'info';

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }) {
  const tones: Record<Tone, string> = {
    success: 'bg-success-bg text-success-fg',
    warning: 'bg-warning-bg text-warning-fg',
    error: 'bg-error-bg text-error-fg',
    info: 'bg-info-bg text-info-fg',
    neutral: 'bg-surface-sunken text-content-muted',
  };
  return (
    <span className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

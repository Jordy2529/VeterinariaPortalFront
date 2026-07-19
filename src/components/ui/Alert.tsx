import type { ReactNode } from 'react';

type Tone = 'error' | 'info' | 'success';

export function Alert({ children, tone = 'error' }: { children: ReactNode; tone?: Tone }) {
  const tones: Record<Tone, string> = {
    error: 'bg-error-bg text-error-fg border-error-border',
    info: 'bg-info-bg text-info-fg border-info-border',
    success: 'bg-success-bg text-success-fg border-success-border',
  };
  return <div className={`rounded-md border px-4 py-3 text-data ${tones[tone]}`}>{children}</div>;
}

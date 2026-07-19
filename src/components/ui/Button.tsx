import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Spinner } from './Spinner';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  loading?: boolean;
  children: ReactNode;
}

export function Button({ variant = 'primary', loading, disabled, children, className, ...rest }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-medium transition disabled:opacity-50 disabled:pointer-events-none';
  const tone =
    variant === 'primary'
      ? 'bg-brand-600 text-white hover:bg-brand-700 focus:shadow-focus'
      : 'border border-border-strong bg-surface text-content hover:bg-surface-sunken';
  return (
    <button className={`${base} ${tone} ${className ?? ''}`} disabled={disabled || loading} {...rest}>
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  );
}

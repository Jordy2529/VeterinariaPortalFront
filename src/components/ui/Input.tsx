import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...rest }: InputProps) {
  return (
    <label className="flex flex-col gap-2 text-left">
      {label && <span className="text-data font-medium text-content-muted">{label}</span>}
      <input
        className={`rounded-md border border-border-strong bg-surface px-3 py-2 text-base text-content outline-none transition focus:border-brand-500 focus:shadow-focus ${className ?? ''}`}
        {...rest}
      />
    </label>
  );
}

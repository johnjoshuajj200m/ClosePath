import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-2">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-2 rounded-lg text-text placeholder-muted',
          'backdrop-blur-[12px] transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error && 'border-red-500 focus:ring-red-500',
          className
        )}
        style={{
          background: 'rgba(17,24,39,0.35)',
          border: error ? '1px solid rgb(239, 68, 68)' : '1px solid rgba(229,231,235,0.12)',
        }}
        onFocus={(e) => {
          if (!error) {
            e.target.style.borderColor = 'var(--accent)';
            e.target.style.boxShadow = '0 0 0 2px var(--accent-soft)';
          }
        }}
        onBlur={(e) => {
          if (!error) {
            e.target.style.borderColor = 'rgba(229,231,235,0.12)';
            e.target.style.boxShadow = 'none';
          }
        }}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}

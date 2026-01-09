import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-[var(--bg)] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden';
  
  const variants = {
    primary: cn(
      'text-text',
      'border',
      'backdrop-blur-[12px]',
      'hover:shadow-[0_0_20px_rgba(255,77,45,0.3)]',
      'transition-all duration-200'
    ),
    secondary: cn(
      'text-text',
      'backdrop-blur-[12px]',
      'hover:opacity-90',
      'transition-all duration-200'
    ),
    ghost: cn(
      'text-text',
      'backdrop-blur-[12px]',
      'hover:opacity-90',
      'transition-all duration-200'
    ),
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const primaryStyle: React.CSSProperties = {
    background: 'linear-gradient(180deg, rgba(255,77,45,0.22), rgba(17,24,39,0.35))',
    borderColor: 'rgba(255,77,45,0.35)',
  };

  const secondaryStyle: React.CSSProperties = {
    background: 'rgba(17,24,39,0.35)',
    borderColor: 'rgba(229,231,235,0.12)',
  };

  const ghostStyle: React.CSSProperties = {
    background: 'rgba(17,24,39,0.2)',
    borderColor: 'transparent',
  };

  const getStyle = () => {
    if (variant === 'primary') return primaryStyle;
    if (variant === 'secondary') return secondaryStyle;
    return ghostStyle;
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      style={getStyle()}
      {...props}
    >
      {children}
    </button>
  );
}

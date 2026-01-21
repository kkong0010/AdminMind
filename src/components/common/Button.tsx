import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'error' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'font-medium rounded transition-all duration-fast disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-admin text-white hover:bg-admin-dark',
    secondary: 'bg-bg-tertiary text-text-primary hover:bg-border-light',
    outline: 'border-2 border-admin text-admin hover:bg-admin-lighter',
    success: 'bg-success text-white hover:bg-success-dark',
    error: 'bg-error text-white hover:bg-error-dark',
    warning: 'bg-warning text-white hover:bg-warning-dark',
  };

  const sizeStyles = {
    sm: 'px-sm py-xs text-sm',
    md: 'px-md py-sm text-base',
    lg: 'px-lg py-md text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'reimbursement' | 'visitor' | 'teambuilding' | 'supplies' | 'assets' | 'pending' | 'approved' | 'rejected';
  className?: string;
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variantStyles = {
    default: 'bg-bg-tertiary text-text-primary',
    success: 'bg-success-light text-success-dark',
    warning: 'bg-warning-light text-warning-dark',
    error: 'bg-error-light text-error-dark',
    info: 'bg-info-light text-info-dark',
    reimbursement: 'bg-admin-lighter text-admin-dark',
    visitor: 'bg-info-light text-info-dark',
    teambuilding: 'bg-success-light text-success-dark',
    supplies: 'bg-warning-light text-warning-dark',
    assets: 'bg-error-light text-error-dark',
    pending: 'bg-warning-light text-warning-dark',
    approved: 'bg-success-light text-success-dark',
    rejected: 'bg-error-light text-error-dark',
  };

  return (
    <span
      className={`inline-block px-sm py-xs text-xs font-medium rounded ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

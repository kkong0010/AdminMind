import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down';
}

export default function KPICard({ title, value, change, icon: Icon, trend }: KPICardProps) {
  return (
    <div className="bg-bg-secondary rounded-md p-lg shadow hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-md">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="text-3xl font-bold text-text-primary mt-xs">{value}</p>
        </div>
        <div className="w-12 h-12 bg-admin-lighter rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-admin" />
        </div>
      </div>

      {change && (
        <div className="flex items-center gap-xs">
          <span
            className={`text-sm font-medium ${
              trend === 'up' ? 'text-success' : 'text-error'
            }`}
          >
            {change}
          </span>
          <span className="text-xs text-text-tertiary">vs last month</span>
        </div>
      )}
    </div>
  );
}

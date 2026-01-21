import { Bell, Search, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 bg-bg-secondary border-b border-border-light flex items-center justify-between px-lg">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-sm top-1/2 -translate-y-1/2 text-text-tertiary"
          />
          <input
            type="text"
            placeholder="搜索..."
            className="w-full pl-10 pr-md py-sm bg-bg-primary border border-border-light rounded text-sm focus:outline-none focus:border-admin transition-colors"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-md">
        {/* Notifications */}
        <button className="relative p-sm hover:bg-bg-tertiary rounded transition-colors">
          <Bell size={20} className="text-text-secondary" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>

        {/* Settings */}
        <button className="p-sm hover:bg-bg-tertiary rounded transition-colors">
          <Settings size={20} className="text-text-secondary" />
        </button>
      </div>
    </header>
  );
}

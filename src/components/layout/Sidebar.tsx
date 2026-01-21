import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  ClipboardCheck,
  Receipt,
  Users,
  PartyPopper,
  Package,
  Monitor,
} from 'lucide-react';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { name: '仪表盘', path: '/', icon: <LayoutDashboard size={20} /> },
  { name: '智能对话', path: '/chat', icon: <MessageSquare size={20} /> },
  { name: '审批队列', path: '/approvals', icon: <ClipboardCheck size={20} /> },
  { name: '报销管理', path: '/reimbursement', icon: <Receipt size={20} /> },
  { name: '访客管理', path: '/visitors', icon: <Users size={20} /> },
  { name: '团建活动', path: '/teambuilding', icon: <PartyPopper size={20} /> },
  { name: '办公用品', path: '/supplies', icon: <Package size={20} /> },
  { name: '资产管理', path: '/assets', icon: <Monitor size={20} /> },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-bg-secondary border-r border-border-light flex flex-col">
      {/* Logo */}
      <div className="p-lg border-b border-border-light">
        <h1 className="text-2xl font-bold text-admin">AdminMind</h1>
        <p className="text-xs text-text-secondary mt-xs">智能行政平台</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-md overflow-y-auto custom-scrollbar">
        <ul className="space-y-xs">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-sm px-md py-sm rounded transition-all duration-fast ${
                    isActive
                      ? 'bg-admin text-white'
                      : 'text-text-primary hover:bg-bg-tertiary'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-lg border-t border-border-light">
        <div className="flex items-center gap-sm">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
            alt="Sarah Chen"
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="text-sm font-medium text-text-primary">陈莎莎</p>
            <p className="text-xs text-text-secondary">管理员</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

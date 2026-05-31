import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  BarChart3,
  Zap,
  Cloud,
  FileText,
  Settings,
} from 'lucide-react';
import { Logo } from './Logo';

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/analysis', icon: BarChart3, label: 'Analysis' },
  { to: '/recommendations', icon: Zap, label: 'Recommendations' },
  { to: '/integrations', icon: Cloud, label: 'Integrations' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const location = useLocation();
  const unreadRecs = 3;

  return (
    <aside className="w-64 bg-nyzio-card border-r border-nyzio-border flex flex-col min-h-screen">
      <div className="p-6">
        <Logo size="md" />
      </div>
      <nav className="flex-1 px-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition ${
                  isActive
                    ? 'bg-nyzio-primary/15 border-l-[3px] border-nyzio-primary'
                    : 'hover:bg-nyzio-primary/5'
                }`
              }
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-nyzio-primary' : 'text-nyzio-text-dim'}`} />
              <span className={isActive ? 'font-medium text-white' : 'text-nyzio-text-dim'}>
                {item.label}
              </span>
              {item.to === '/recomendacoes' && unreadRecs > 0 && (
                <span className="ml-auto bg-nyzio-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {unreadRecs}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  BarChart3,
  Zap,
  Cloud,
  FileText,
  Settings,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/analise', icon: BarChart3, label: 'Analise' },
  { to: '/recomendacoes', icon: Zap, label: 'Recomendacoes' },
  { to: '/integracoes', icon: Cloud, label: 'Integracoes' },
  { to: '/relatorios', icon: FileText, label: 'Relatorios' },
  { to: '/configuracoes', icon: Settings, label: 'Configuracoes' },
];

export function Sidebar() {
  const location = useLocation();
  const unreadRecs = 3;

  return (
    <aside className="w-64 bg-nyzio-card border-r border-nyzio-border flex flex-col min-h-screen">
      <div className="p-6 flex items-center gap-3">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="14" fill="#f36500"/>
          <path d="M10 12 L10 20 M14 10 L14 22 M18 14 L18 22 M22 12 L22 20" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        <span className="text-xl font-bold text-white">Nyzio</span>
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

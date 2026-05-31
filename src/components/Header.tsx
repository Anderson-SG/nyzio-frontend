import { Bell, ChevronDown } from 'lucide-react';

export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        <p className="text-nyzio-text-dim mt-1">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-nyzio-border">
          <Bell className="w-6 h-6 text-nyzio-text-dim" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-nyzio-accent rounded-full border-2 border-nyzio-bg"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-nyzio-border">
          <div className="w-10 h-10 rounded-full bg-nyzio-primary flex items-center justify-center text-white font-bold text-sm">AG</div>
          <div className="text-sm">
            <p className="text-white font-medium">Anderson</p>
            <p className="text-nyzio-text-dim">Admin</p>
          </div>
          <ChevronDown className="w-4 h-4 text-nyzio-text-dim" />
        </div>
      </div>
    </div>
  );
}

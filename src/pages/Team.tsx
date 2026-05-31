import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Plus } from 'lucide-react';

export function Team() {
  const { team } = useMockData();

  return (
    <div>
      <Header title="Gerenciamento de Time" subtitle="Convide e gerencie membros da organizacao" />

      <div className="flex justify-end mb-6">
        <button className="px-4 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Convidar membro
        </button>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nyzio-border text-nyzio-text-dim">
                <th className="text-left py-3 px-3">Membro</th>
                <th className="text-left py-3 px-3">Email</th>
                <th className="text-left py-3 px-3">Role</th>
                <th className="text-left py-3 px-3">Status</th>
                <th className="text-right py-3 px-3">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {team.map((m) => (
                <tr key={m.id} className="border-b border-nyzio-border/50">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: m.avatarColor }}
                      >
                        {m.initials}
                      </div>
                      <span className="text-white">{m.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-nyzio-text-dim">{m.email}</td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      m.role === 'owner' ? 'bg-nyzio-accent/20 text-nyzio-accent' : 'bg-nyzio-primary/20 text-nyzio-primary'
                    }`}>
                      {m.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={m.status === 'active' ? 'text-nyzio-green text-xs' : 'text-nyzio-yellow text-xs'}>
                      {m.status === 'active' ? 'Ativo' : 'Pendente'}
                    </span>
                  </td>
                  <td className="text-right py-3 px-3">
                    {m.status === 'pending' && (
                      <button className="text-nyzio-text-dim hover:text-white text-xs">Reenviar</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 bg-nyzio-card rounded-xl border border-nyzio-border p-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-white">Plano Pro - 5 seats</p>
          <p className="text-xs text-nyzio-text-dim">2 de 5 utilizados</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-32 h-2 bg-nyzio-bg rounded-full">
            <div className="w-[40%] h-2 bg-nyzio-primary rounded-full"></div>
          </div>
          <span className="text-xs text-nyzio-text-dim">40%</span>
        </div>
      </div>
    </div>
  );
}

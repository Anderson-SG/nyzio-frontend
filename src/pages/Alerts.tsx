import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Plus, AlertTriangle, TrendingUp, Bell, Pencil } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export function Alerts() {
  const { alerts } = useMockData();

  return (
    <div>
      <Header title="Alertas e Thresholds" subtitle="Configure notificacoes proativas para seus custos de cloud" />

      <div className="flex justify-end mb-6">
        <button className="px-4 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Novo alerta
        </button>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5 mb-5">
        <h3 className="text-lg font-semibold text-white mb-4">Alertas configurados</h3>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between p-4 bg-nyzio-bg rounded-lg border border-nyzio-border">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  alert.icon === 'warning' ? 'bg-nyzio-red/20' : alert.icon === 'trend' ? 'bg-nyzio-yellow/20' : 'bg-nyzio-primary/20'
                }`}>
                  {alert.icon === 'warning' ? <AlertTriangle className="w-5 h-5 text-nyzio-red" /> :
                   alert.icon === 'trend' ? <TrendingUp className="w-5 h-5 text-nyzio-yellow" /> :
                   <Bell className="w-5 h-5 text-nyzio-primary" />}
                </div>
                <div>
                  <p className="text-white font-medium">{alert.name}</p>
                  <p className="text-xs text-nyzio-text-dim">{alert.provider} | Notificacao: {alert.channels.join(', ')} | Frequencia: {alert.frequency}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={alert.status} />
                <button className="text-nyzio-text-dim hover:text-white">
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Historico de alertas disparados</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nyzio-border text-nyzio-text-dim">
                <th className="text-left py-3 px-3">Data</th>
                <th className="text-left py-3 px-3">Alerta</th>
                <th className="text-left py-3 px-3">Cloud</th>
                <th className="text-left py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-nyzio-border/50">
                <td className="py-3 px-3 text-nyzio-text-dim">31 Mai, 08:42</td>
                <td className="py-3 px-3 text-white">Custo mensal ultrapassa R$ 15.000</td>
                <td className="py-3 px-3"><span className="text-[#FF9900]">AWS</span></td>
                <td className="py-3 px-3"><span className="text-nyzio-red">Disparado</span></td>
              </tr>
              <tr className="border-b border-nyzio-border/50">
                <td className="py-3 px-3 text-nyzio-text-dim">28 Mai, 14:15</td>
                <td className="py-3 px-3 text-white">Variacao {'>'} 20% em relacao ao mes anterior</td>
                <td className="py-3 px-3"><span className="text-[#FF9900]">AWS</span></td>
                <td className="py-3 px-3"><span className="text-nyzio-green">Resolvido</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

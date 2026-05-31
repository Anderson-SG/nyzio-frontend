import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Download, Check } from 'lucide-react';

export function Billing() {
  const { invoices } = useMockData();

  return (
    <div>
      <Header title="Billing e Planos" subtitle="Gerencie seu plano e pagamentos" />

      <div className="grid grid-cols-3 gap-5 mb-6">
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Plano atual</p>
          <p className="text-2xl font-bold text-white">Pro</p>
          <p className="text-xs text-nyzio-text-dim">R$ 49/mes</p>
        </div>
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Proximo pagamento</p>
          <p className="text-2xl font-bold text-white">15 Jun</p>
          <p className="text-xs text-nyzio-text-dim">Cartao **** 4242</p>
        </div>
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Trial</p>
          <p className="text-2xl font-bold text-white">12 dias</p>
          <p className="text-xs text-nyzio-text-dim">Restantes</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mb-6">
        <div className="bg-nyzio-bg rounded-xl border border-nyzio-border p-5">
          <h3 className="text-lg font-semibold text-white mb-2">Free</h3>
          <p className="text-3xl font-bold text-white mb-4">R$ 0<span className="text-sm text-nyzio-text-dim">/mes</span></p>
          <ul className="space-y-2 text-sm text-nyzio-text-dim mb-4">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />1 cloud</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />3 usuarios</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Email semanal</li>
            <li className="flex items-center gap-2"><span className="w-4 text-nyzio-red">×</span>Relatorios PDF</li>
          </ul>
        </div>
        <div className="bg-nyzio-card rounded-xl border border-nyzio-primary p-5 relative">
          <span className="absolute top-0 right-0 bg-nyzio-primary text-white text-xs px-2 py-1 rounded-bl-lg">ATUAL</span>
          <h3 className="text-lg font-semibold text-white mb-2">Pro</h3>
          <p className="text-3xl font-bold text-white mb-4">R$ 49<span className="text-sm text-nyzio-text-dim">/mes</span></p>
          <ul className="space-y-2 text-sm text-nyzio-text-dim mb-4">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />3 clouds</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />10 usuarios</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Alertas em tempo real</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Relatorios PDF/CSV</li>
          </ul>
        </div>
        <div className="bg-nyzio-bg rounded-xl border border-nyzio-border p-5">
          <h3 className="text-lg font-semibold text-white mb-2">Enterprise</h3>
          <p className="text-3xl font-bold text-white mb-4">R$ 199<span className="text-sm text-nyzio-text-dim">/mes</span></p>
          <ul className="space-y-2 text-sm text-nyzio-text-dim mb-4">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Clouds ilimitadas</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Usuarios ilimitados</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />API access</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-nyzio-green" />Suporte dedicado</li>
          </ul>
          <button className="w-full py-2 bg-nyzio-border text-white text-sm rounded-lg">Falar com vendas</button>
        </div>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Historico de faturas</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nyzio-border text-nyzio-text-dim">
                <th className="text-left py-3 px-3">Fatura</th>
                <th className="text-left py-3 px-3">Data</th>
                <th className="text-left py-3 px-3">Valor</th>
                <th className="text-left py-3 px-3">Status</th>
                <th className="text-right py-3 px-3">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-nyzio-border/50">
                  <td className="py-3 px-3 text-white">#{inv.id}</td>
                  <td className="py-3 px-3 text-nyzio-text-dim">{inv.date}</td>
                  <td className="py-3 px-3 text-white">R$ {inv.amount.toFixed(2).replace('.', ',')}</td>
                  <td className="py-3 px-3"><span className="text-nyzio-green">{inv.status === 'paid' ? 'Pago' : inv.status}</span></td>
                  <td className="text-right py-3 px-3">
                    <button className="text-nyzio-primary hover:text-white text-sm flex items-center gap-1">
                      <Download className="w-4 h-4" /> Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

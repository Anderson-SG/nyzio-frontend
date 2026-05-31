import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Plus, Edit, Unlink } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export function Integrations() {
  const { integrations } = useMockData();

  return (
    <div>
      <Header title="Gerenciamento de Clouds" subtitle="Gerencie suas integracoes com provedores de cloud" />

      <div className="flex justify-end mb-6">
        <button className="px-4 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Adicionar integracao
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-6">
        {integrations.map((int) => (
          <div key={int.id} className={`bg-nyzio-card rounded-xl border border-nyzio-border p-5 ${int.status === 'unavailable' ? 'opacity-50' : ''}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: int.provider === 'aws' ? '#FF9900' : int.provider === 'gcp' ? '#4285F4' : '#0078D4' }}
                >
                  <span className="text-white font-bold text-xs">{int.provider.toUpperCase()}</span>
                </div>
                <div>
                  <p className="text-white font-semibold">{int.provider === 'aws' ? 'Amazon Web Services' : int.provider === 'gcp' ? 'Google Cloud Platform' : 'Microsoft Azure'}</p>
                  <p className="text-xs text-nyzio-text-dim">{int.accountName ? `Conta: ${int.accountName}` : 'Nao conectado'}</p>
                </div>
              </div>
              <StatusBadge status={int.status} />
            </div>

            {int.status === 'active' && (
              <>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-nyzio-bg rounded-lg p-3">
                    <p className="text-xs text-nyzio-text-dim">Custo/mes</p>
                    <p className="text-lg font-bold text-white">R$ {int.monthlyCost.toLocaleString()}</p>
                  </div>
                  <div className="bg-nyzio-bg rounded-lg p-3">
                    <p className="text-xs text-nyzio-text-dim">Servicos</p>
                    <p className="text-lg font-bold text-white">{int.servicesCount}</p>
                  </div>
                  <div className="bg-nyzio-bg rounded-lg p-3">
                    <p className="text-xs text-nyzio-text-dim">Recursos</p>
                    <p className="text-lg font-bold text-white">{int.resourcesCount}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-nyzio-text-dim">Ultimo sync: {int.lastSync}</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-xs border border-nyzio-border rounded hover:border-nyzio-primary text-nyzio-text transition flex items-center gap-1">
                      <Edit className="w-3 h-3" /> Editar
                    </button>
                    <button className="px-3 py-1.5 text-xs border border-nyzio-border rounded hover:border-nyzio-red text-nyzio-text transition flex items-center gap-1">
                      <Unlink className="w-3 h-3" /> Desconectar
                    </button>
                  </div>
                </div>
              </>
            )}

            {int.status === 'unavailable' && (
              <p className="text-sm text-nyzio-text-dim text-center py-6">Em breve. Entre na lista de espera para ser notificado.</p>
            )}
          </div>
        ))}
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Adicionar nova integracao</h3>
        <div className="grid grid-cols-3 gap-4">
          {integrations.map((int) => (
            <div
              key={int.id}
              className={`bg-nyzio-bg rounded-xl border border-nyzio-border p-5 cursor-pointer transition ${
                int.status === 'active' ? 'hover:border-nyzio-primary' : 'opacity-50'
              }`}
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: int.provider === 'aws' ? '#FF9900' : int.provider === 'gcp' ? '#4285F4' : '#0078D4' }}
              >
                <span className="text-white font-bold text-sm">{int.provider.toUpperCase()}</span>
              </div>
              <p className="text-white font-medium">{int.provider === 'aws' ? 'Amazon Web Services' : int.provider === 'gcp' ? 'Google Cloud Platform' : 'Microsoft Azure'}</p>
              <p className="text-xs text-nyzio-text-dim">{int.status === 'active' ? 'Conectar nova conta' : 'Em breve'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

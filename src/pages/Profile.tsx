import { Header } from '../components/Header';
import { useState } from 'react';

export function Profile() {
  const [activeTab, setActiveTab] = useState('perfil');

  return (
    <div>
      <Header title="Perfil e Configuracoes" subtitle="Gerencie seus dados e preferencias" />

      <div className="grid grid-cols-4 gap-4 mb-6">
        {['perfil', 'notificacoes', 'seguranca', 'preferencias'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm rounded-lg capitalize transition ${
              activeTab === tab
                ? 'bg-nyzio-primary text-white'
                : 'bg-nyzio-card border border-nyzio-border text-nyzio-text-dim'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'perfil' && (
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-6 max-w-2xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-nyzio-primary flex items-center justify-center text-white text-2xl font-bold">AG</div>
            <div>
              <button className="px-3 py-1.5 bg-nyzio-border text-white text-xs rounded-lg">Alterar foto</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-nyzio-text-dim mb-1">Nome</label>
              <input type="text" defaultValue="Anderson Goncalves" className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-white text-sm" />
            </div>
            <div>
              <label className="block text-sm text-nyzio-text-dim mb-1">Email</label>
              <input type="text" defaultValue="anderson.coder@gmail.com" className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-white text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-nyzio-text-dim mb-1">Empresa</label>
              <input type="text" defaultValue="CatnipLabs" className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-white text-sm" />
            </div>
            <div>
              <label className="block text-sm text-nyzio-text-dim mb-1">Cargo</label>
              <input type="text" defaultValue="CTO" className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-white text-sm" />
            </div>
          </div>
          <button className="px-6 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg">Salvar alteracoes</button>
        </div>
      )}

      {activeTab !== 'perfil' && (
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-6 max-w-2xl">
          <p className="text-nyzio-text-dim">Tab "{activeTab}" em desenvolvimento...</p>
        </div>
      )}
    </div>
  );
}

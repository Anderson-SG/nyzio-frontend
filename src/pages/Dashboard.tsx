import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Zap } from 'lucide-react';

export function Dashboard() {
  const { totalMonthlyCost, totalPotentialSavings, savingsPercentage, services, recommendations } = useMockData();

  return (
    <div>
      <Header title="Dashboard" subtitle="Visao geral dos seus custos e oportunidades de economia" />

      {/* Cloud Status Banner */}
      <div className="flex items-center gap-3 bg-nyzio-card border border-nyzio-border rounded-xl px-4 py-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-[#FF9900] flex items-center justify-center">
          <span className="text-white font-bold text-xs">AWS</span>
        </div>
        <div className="flex-1">
          <p className="text-sm text-white font-medium">AWS conectada - Conta prod-nyzio</p>
          <p className="text-xs text-nyzio-text-dim">Ultima sincronizacao: 5 minutos atras</p>
        </div>
        <span className="bg-nyzio-green/20 text-nyzio-green text-xs font-medium px-2 py-1 rounded-full">Ativa</span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        <div className="bg-gradient-to-br from-nyzio-card to-[#2a2a2a] rounded-xl p-5 border border-nyzio-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-nyzio-text-dim">Custo mensal</span>
            <span className="text-xs text-nyzio-red bg-nyzio-red/10 px-2 py-0.5 rounded-full">+12% vs mes anterior</span>
          </div>
          <p className="text-3xl font-bold text-white">R$ {totalMonthlyCost.toLocaleString()}</p>
          <svg className="w-full h-10 mt-2" viewBox="0 0 100 30">
            <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4634fd" stopOpacity="0.3"/><stop offset="100%" stopColor="#4634fd" stopOpacity="0"/></linearGradient></defs>
            <path d="M0,25 Q10,20 20,22 T40,18 T60,15 T80,20 T100,12 L100,30 L0,30Z" fill="url(#g1)"/>
            <path d="M0,25 Q10,20 20,22 T40,18 T60,15 T80,20 T100,12" fill="none" stroke="#4634fd" strokeWidth="2"/>
          </svg>
        </div>
        <div className="bg-gradient-to-br from-nyzio-card to-[#2a2a2a] rounded-xl p-5 border border-nyzio-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-nyzio-text-dim">Economia potencial</span>
            <span className="text-xs text-nyzio-green bg-nyzio-green/10 px-2 py-0.5 rounded-full">R$ {totalPotentialSavings.toLocaleString()}/ano</span>
          </div>
          <p className="text-3xl font-bold text-nyzio-green">{savingsPercentage}%</p>
          <p className="text-sm text-nyzio-text-dim mt-1">{recommendations.length} acoes pendentes</p>
        </div>
        <div className="bg-gradient-to-br from-nyzio-card to-[#2a2a2a] rounded-xl p-5 border border-nyzio-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-nyzio-text-dim">Maior desperdicio</span>
            <span className="text-xs text-nyzio-yellow bg-nyzio-yellow/10 px-2 py-0.5 rounded-full">EC2</span>
          </div>
          <p className="text-3xl font-bold text-white">R$ 4.230</p>
          <p className="text-sm text-nyzio-text-dim mt-1">Instancias subutilizadas</p>
        </div>
        <div className="bg-gradient-to-br from-nyzio-card to-[#2a2a2a] rounded-xl p-5 border border-nyzio-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-nyzio-text-dim">Servicos monitorados</span>
          </div>
          <p className="text-3xl font-bold text-white">8</p>
          <div className="flex gap-1 mt-2">
            <span className="w-2 h-2 rounded-full bg-nyzio-red"></span>
            <span className="w-2 h-2 rounded-full bg-nyzio-yellow"></span>
            <span className="w-2 h-2 rounded-full bg-nyzio-green"></span>
            <span className="w-2 h-2 rounded-full bg-nyzio-primary"></span>
          </div>
        </div>
      </div>

      {/* Chart + Actions */}
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Evolucao de custos</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs rounded-lg bg-nyzio-primary text-white">6 meses</button>
              <button className="px-3 py-1 text-xs rounded-lg bg-nyzio-border text-nyzio-text-dim">30 dias</button>
              <button className="px-3 py-1 text-xs rounded-lg bg-nyzio-border text-nyzio-text-dim">7 dias</button>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-4 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-nyzio-primary"></span> Custo real</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-nyzio-accent"></span> Custo otimizado</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-nyzio-text-dim"></span> Projetado</span>
          </div>
          <svg className="w-full h-48" viewBox="0 0 600 180">
            <defs>
              <linearGradient id="realGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4634fd" stopOpacity="0.4"/><stop offset="100%" stopColor="#4634fd" stopOpacity="0"/></linearGradient>
              <linearGradient id="optGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f36500" stopOpacity="0.3"/><stop offset="100%" stopColor="#f36500" stopOpacity="0"/></linearGradient>
            </defs>
            <line x1="0" y1="160" x2="600" y2="160" stroke="#323232" strokeWidth="1"/>
            <line x1="0" y1="120" x2="600" y2="120" stroke="#323232" strokeWidth="0.5"/>
            <line x1="0" y1="80" x2="600" y2="80" stroke="#323232" strokeWidth="0.5"/>
            <line x1="0" y1="40" x2="600" y2="40" stroke="#323232" strokeWidth="0.5"/>
            <path d="M0,140 L100,130 L200,125 L300,120 L400,100 L500,90 L600,80 L600,160 L0,160Z" fill="url(#realGrad)"/>
            <path d="M0,140 L100,130 L200,125 L300,120 L400,100 L500,90 L600,80" fill="none" stroke="#4634fd" strokeWidth="2"/>
            <path d="M0,145 L100,138 L200,135 L300,130 L400,115 L500,105 L600,95 L600,160 L0,160Z" fill="url(#optGrad)"/>
            <path d="M0,145 L100,138 L200,135 L300,130 L400,115 L500,105 L600,95" fill="none" stroke="#f36500" strokeWidth="2" strokeDasharray="5,3"/>
            <circle cx="300" cy="120" r="4" fill="#4634fd" stroke="#1e1e1e" strokeWidth="2"/>
            <circle cx="500" cy="90" r="4" fill="#4634fd" stroke="#1e1e1e" strokeWidth="2"/>
            <text x="0" y="175" fill="#888" fontSize="10">Jan</text>
            <text x="100" y="175" fill="#888" fontSize="10">Fev</text>
            <text x="200" y="175" fill="#888" fontSize="10">Mar</text>
            <text x="300" y="175" fill="#888" fontSize="10">Abr</text>
            <text x="400" y="175" fill="#888" fontSize="10">Mai</text>
            <text x="500" y="175" fill="#888" fontSize="10">Jun</text>
          </svg>
        </div>

        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Acoes recomendadas</h3>
            <span className="text-xs text-nyzio-accent cursor-pointer">Ver todas</span>
          </div>
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((rec) => (
              <div key={rec.id} className="p-3 rounded-lg bg-nyzio-bg border border-nyzio-border hover:border-nyzio-primary/50 transition">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    rec.difficulty === 'easy' ? 'bg-nyzio-green/20' : rec.difficulty === 'medium' ? 'bg-nyzio-yellow/20' : 'bg-nyzio-red/20'
                  }`}>
                    <Zap className={`w-4 h-4 ${
                      rec.difficulty === 'easy' ? 'text-nyzio-green' : rec.difficulty === 'medium' ? 'text-nyzio-yellow' : 'text-nyzio-red'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium">{rec.title}</p>
                    <p className="text-xs text-nyzio-text-dim">{rec.description.substring(0, 60)}...</p>
                  </div>
                  <span className="text-sm font-bold text-nyzio-green">R$ {rec.estimatedSavings.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service Breakdown */}
      <div className="mt-5 bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Custo por servico</h3>
        <div className="grid grid-cols-6 gap-4">
          {services.map((svc) => (
            <div key={svc.id} className="p-4 rounded-lg bg-nyzio-bg border border-nyzio-border text-center">
              <div className="w-10 h-10 rounded-lg bg-[#FF9900]/20 flex items-center justify-center mx-auto mb-2">
                <span className="text-[#FF9900] font-bold text-sm">{svc.shortName}</span>
              </div>
              <p className="text-lg font-bold text-white">R$ {svc.monthlyCost.toLocaleString()}</p>
              <p className="text-xs text-nyzio-text-dim">{svc.percentage}%</p>
              <span className={`inline-block mt-1 text-xs ${
                svc.trend > 0 ? 'text-nyzio-red' : svc.trend < 0 ? 'text-nyzio-green' : 'text-nyzio-text-dim'
              }`}>
                {svc.trend > 0 ? '↑' : svc.trend < 0 ? '↓' : '→'} {Math.abs(svc.trend)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

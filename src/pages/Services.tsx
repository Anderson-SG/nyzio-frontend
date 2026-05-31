import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Search, ArrowUp, ArrowDown, Minus } from 'lucide-react';

export function Services() {
  const { services, totalMonthlyCost, totalPotentialSavings } = useMockData();

  return (
    <div>
      <Header title="Detalhes de custo por servico" subtitle="Drill-down dos seus custos na AWS" />

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <select className="bg-nyzio-card border border-nyzio-border rounded-lg px-3 py-2 text-sm">
            <option>AWS - prod-nyzio</option>
          </select>
          <select className="bg-nyzio-card border border-nyzio-border rounded-lg px-3 py-2 text-sm">
            <option>Ultimos 30 dias</option>
            <option>7 dias</option>
            <option>90 dias</option>
          </select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nyzio-text-dim" />
            <input type="text" placeholder="Buscar recurso..." className="bg-nyzio-card border border-nyzio-border rounded-lg pl-9 pr-3 py-2 text-sm w-48 text-white placeholder-nyzio-text-dim" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 mb-6">
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Custo total no periodo</p>
          <p className="text-3xl font-bold text-white">R$ {totalMonthlyCost.toLocaleString()}</p>
        </div>
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Variacao vs anterior</p>
          <p className="text-3xl font-bold text-nyzio-red">+12%</p>
        </div>
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <p className="text-sm text-nyzio-text-dim mb-1">Oportunidade de economia</p>
          <p className="text-3xl font-bold text-nyzio-green">R$ {totalPotentialSavings.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-6">
        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <h3 className="text-lg font-semibold text-white mb-4">Distribuicao por servico</h3>
          <svg className="w-full h-48" viewBox="0 0 300 200">
            <circle cx="150" cy="100" r="70" fill="none" stroke="#FF9900" strokeWidth="25" strokeDasharray="110 330" />
            <circle cx="150" cy="100" r="70" fill="none" stroke="#4634fd" strokeWidth="25" strokeDasharray="75 365" strokeDashoffset="-110" />
            <circle cx="150" cy="100" r="70" fill="none" stroke="#22c55e" strokeWidth="25" strokeDasharray="55 385" strokeDashoffset="-185" />
            <circle cx="150" cy="100" r="70" fill="none" stroke="#eab308" strokeWidth="25" strokeDasharray="38 402" strokeDashoffset="-240" />
            <circle cx="150" cy="100" r="70" fill="none" stroke="#ef4444" strokeWidth="25" strokeDasharray="27 413" strokeDashoffset="-278" />
            <circle cx="150" cy="100" r="70" fill="none" stroke="#888" strokeWidth="25" strokeDasharray="26 414" strokeDashoffset="-305" />
            <text x="150" y="95" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">6</text>
            <text x="150" y="115" textAnchor="middle" fill="#888" fontSize="10">servicos</text>
          </svg>
          <div className="grid grid-cols-3 gap-2 mt-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#FF9900]"></span>EC2 33%</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-nyzio-primary"></span>S3 23%</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-nyzio-green"></span>RDS 16%</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-nyzio-yellow"></span>CW 11%</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-nyzio-red"></span>LB 8%</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-nyzio-text-dim"></span>Outros 9%</span>
          </div>
        </div>

        <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
          <h3 className="text-lg font-semibold text-white mb-4">Comparativo mensal</h3>
          <svg className="w-full h-48" viewBox="0 0 400 180">
            <line x1="0" y1="160" x2="400" y2="160" stroke="#323232" strokeWidth="1"/>
            <rect x="30" y="100" width="30" height="60" fill="#4634fd" rx="2"/>
            <rect x="70" y="110" width="30" height="50" fill="#f36500" rx="2"/>
            <rect x="130" y="80" width="30" height="80" fill="#4634fd" rx="2"/>
            <rect x="170" y="95" width="30" height="65" fill="#f36500" rx="2"/>
            <rect x="230" y="60" width="30" height="100" fill="#4634fd" rx="2"/>
            <rect x="270" y="75" width="30" height="85" fill="#f36500" rx="2"/>
            <rect x="330" y="50" width="30" height="110" fill="#4634fd" rx="2"/>
            <rect x="370" y="65" width="30" height="95" fill="#f36500" rx="2"/>
            <text x="45" y="175" textAnchor="middle" fill="#888" fontSize="9">Mai</text>
            <text x="150" y="175" textAnchor="middle" fill="#888" fontSize="9">Jun</text>
            <text x="245" y="175" textAnchor="middle" fill="#888" fontSize="9">Jul</text>
            <text x="350" y="175" textAnchor="middle" fill="#888" fontSize="9">Ago</text>
          </svg>
          <div className="flex gap-4 text-xs mt-2">
            <span className="flex items-center gap-1"><span className="w-3 h-2 bg-nyzio-primary rounded"></span>Custo real</span>
            <span className="flex items-center gap-1"><span className="w-3 h-2 bg-nyzio-accent rounded"></span>Otimizado</span>
          </div>
        </div>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Custo por servico e recurso</h3>
          <span className="text-xs text-nyzio-text-dim">Clique para expandir detalhes</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nyzio-border text-nyzio-text-dim">
                <th className="text-left py-3 px-3">Servico</th>
                <th className="text-right py-3 px-3">Custo mensal</th>
                <th className="text-right py-3 px-3">% do total</th>
                <th className="text-right py-3 px-3">Trend</th>
                <th className="text-right py-3 px-3">Economia</th>
                <th className="text-center py-3 px-3">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {services.map((svc) => (
                <tr key={svc.id} className="border-b border-nyzio-border/50 hover:bg-nyzio-bg/50 cursor-pointer">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#FF9900]/20 flex items-center justify-center text-[#FF9900] font-bold text-xs">{svc.shortName}</div>
                      <div>
                        <p className="text-white font-medium">{svc.name}</p>
                        <p className="text-xs text-nyzio-text-dim">{svc.resourceCount} recursos</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-3 px-3 text-white font-medium">R$ {svc.monthlyCost.toLocaleString()}</td>
                  <td className="text-right py-3 px-3 text-nyzio-text-dim">{svc.percentage}%</td>
                  <td className="text-right py-3 px-3">
                    {svc.trend > 0 ? <span className="text-nyzio-red flex items-center justify-end gap-1"><ArrowUp className="w-3 h-3" /> {svc.trend}%</span> :
                     svc.trend < 0 ? <span className="text-nyzio-green flex items-center justify-end gap-1"><ArrowDown className="w-3 h-3" /> {Math.abs(svc.trend)}%</span> :
                     <span className="text-nyzio-text-dim flex items-center justify-end gap-1"><Minus className="w-3 h-3" /> 0%</span>}
                  </td>
                  <td className="text-right py-3 px-3 text-nyzio-green">{svc.potentialSavings > 0 ? `R$ ${svc.potentialSavings.toLocaleString()}` : '-'}</td>
                  <td className="text-center py-3 px-3">
                    {svc.recommendationCount > 0 ? (
                      <span className="text-nyzio-accent text-xs">{svc.recommendationCount} recomendacoes</span>
                    ) : (
                      <span className="text-nyzio-text-dim text-xs">-</span>
                    )}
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

import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Plus, FileText, Download } from 'lucide-react';

export function Reports() {
  const { reports } = useMockData();

  return (
    <div>
      <Header title="Relatorios" subtitle="Exporte e compartilhe analises de custos" />

      <div className="flex justify-end mb-6">
        <button className="px-4 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Gerar relatorio
        </button>
      </div>

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5 mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Relatorios gerados</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-nyzio-border text-nyzio-text-dim">
                <th className="text-left py-3 px-3">Nome</th>
                <th className="text-left py-3 px-3">Periodo</th>
                <th className="text-left py-3 px-3">Cloud</th>
                <th className="text-left py-3 px-3">Formato</th>
                <th className="text-left py-3 px-3">Gerado em</th>
                <th className="text-right py-3 px-3">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className="border-b border-nyzio-border/50 hover:bg-nyzio-bg/50">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <FileText className={`w-5 h-5 ${r.format === 'pdf' ? 'text-nyzio-red' : 'text-nyzio-green'}`} />
                      <span className="text-white">{r.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-nyzio-text-dim">{r.period}</td>
                  <td className="py-3 px-3"><span className="text-[#FF9900]">{r.provider}</span></td>
                  <td className="py-3 px-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      r.format === 'pdf' ? 'bg-nyzio-red/20 text-nyzio-red' : 'bg-nyzio-green/20 text-nyzio-green'
                    }`}>
                      {r.format.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-nyzio-text-dim">{r.generatedAt}</td>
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

      <div className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
        <h3 className="text-lg font-semibold text-white mb-4">Gerar novo relatorio</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm text-nyzio-text-dim mb-2">Periodo</label>
            <select className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-sm text-white">
              <option>Ultimos 30 dias</option>
              <option>Ultimos 90 dias</option>
              <option>Este ano</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-nyzio-text-dim mb-2">Cloud</label>
            <select className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-sm text-white">
              <option>AWS - prod-nyzio</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-nyzio-text-dim mb-2">Formato</label>
            <select className="w-full bg-nyzio-bg border border-nyzio-border rounded-lg px-3 py-2 text-sm text-white">
              <option>PDF</option>
              <option>CSV</option>
            </select>
          </div>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="incl-rec" className="w-4 h-4 rounded border-nyzio-border bg-nyzio-bg" />
            <label htmlFor="incl-rec" className="text-sm text-nyzio-text">Incluir recomendacoes</label>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="incl-trend" className="w-4 h-4 rounded border-nyzio-border bg-nyzio-bg" defaultChecked />
            <label htmlFor="incl-trend" className="text-sm text-nyzio-text">Incluir tendencias</label>
          </div>
        </div>
        <button className="px-6 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition">Gerar relatorio</button>
      </div>
    </div>
  );
}

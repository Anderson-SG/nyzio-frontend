import { Header } from '../components/Header';
import { useMockData } from '../hooks/useMockData';
import { Zap, ZapOff, Clock, AlertTriangle } from 'lucide-react';

export function Recommendations() {
  const { recommendations, totalPotentialSavings } = useMockData();

  return (
    <div>
      <Header
        title="Recomendacoes de otimizacao"
        subtitle="Acoes priorizadas por impacto financeiro e facilidade de implementacao"
      />

      <div className="flex items-center gap-6 mb-6 px-4 py-3 bg-nyzio-card rounded-xl border border-nyzio-border">
        <div className="flex items-center gap-2">
          <span className="text-nyzio-text-dim text-sm">Economia total possivel:</span>
          <span className="text-nyzio-green font-bold text-lg">R$ {totalPotentialSavings.toLocaleString()}/ano</span>
        </div>
        <div className="h-6 w-px bg-nyzio-border"></div>
        <div className="flex items-center gap-2">
          <span className="text-nyzio-text-dim text-sm">Acoes rapidas:</span>
          <span className="text-nyzio-accent font-bold text-lg">{recommendations.filter(r => r.isQuickWin).length}</span>
        </div>
        <div className="h-6 w-px bg-nyzio-border"></div>
        <div className="flex items-center gap-2">
          <span className="text-nyzio-text-dim text-sm">Pendentes:</span>
          <span className="text-white font-bold text-lg">{recommendations.length}</span>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <select className="bg-nyzio-card border border-nyzio-border rounded-lg px-3 py-2 text-sm text-nyzio-text">
          <option>Todas as clouds</option>
          <option>AWS</option>
          <option>GCP</option>
          <option>Azure</option>
        </select>
        <select className="bg-nyzio-card border border-nyzio-border rounded-lg px-3 py-2 text-sm text-nyzio-text">
          <option>Todas as categorias</option>
          <option>EC2</option>
          <option>S3</option>
          <option>RDS</option>
          <option>Lambda</option>
        </select>
        <select className="bg-nyzio-card border border-nyzio-border rounded-lg px-3 py-2 text-sm text-nyzio-text">
          <option>Todas as dificuldades</option>
          <option>Facil</option>
          <option>Media</option>
          <option>Dificil</option>
        </select>
      </div>

      <div className="space-y-3">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-nyzio-card rounded-xl border border-nyzio-border p-5">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                rec.difficulty === 'easy' ? 'bg-nyzio-green/20' : rec.difficulty === 'medium' ? 'bg-nyzio-yellow/20' : 'bg-nyzio-red/20'
              }`}>
                <Zap className={`w-6 h-6 ${
                  rec.difficulty === 'easy' ? 'text-nyzio-green' : rec.difficulty === 'medium' ? 'text-nyzio-yellow' : 'text-nyzio-red'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {rec.isQuickWin && (
                    <span className="bg-nyzio-accent/20 text-nyzio-accent text-xs font-bold px-2 py-0.5 rounded">ACAO RAPIDA</span>
                  )}
                  <span className="text-nyzio-text-dim text-xs capitalize">{rec.difficulty === 'easy' ? 'Facil' : rec.difficulty === 'medium' ? 'Media' : 'Dificil'}</span>
                  <span className="text-nyzio-text-dim text-xs">{rec.category.toUpperCase()}</span>
                  <span className="text-nyzio-text-dim text-xs">{rec.provider.toUpperCase()}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{rec.title}</h3>
                <p className="text-sm text-nyzio-text-dim mb-3">{rec.description}</p>
                <div className="flex items-center gap-4 text-xs text-nyzio-text-dim">
                  <span className="flex items-center gap-1"><ZapOff className="w-4 h-4" /> Economia: R$ {rec.estimatedSavings.toLocaleString()}/ano</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Tempo: {rec.implementationTime}</span>
                  <span className="flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Risco: {rec.risk === 'low' ? 'Baixo' : rec.risk === 'medium' ? 'Medio' : 'Alto'}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button className="px-4 py-2 bg-nyzio-primary hover:bg-nyzio-primary/80 text-white text-sm font-medium rounded-lg transition">Saiba mais</button>
                <button className="px-4 py-2 border border-nyzio-border hover:border-nyzio-primary text-nyzio-text text-sm rounded-lg transition">Ignorar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

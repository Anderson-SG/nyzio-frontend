export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: 'bg-nyzio-green/20 text-nyzio-green',
    pending: 'bg-nyzio-yellow/20 text-nyzio-yellow',
    paused: 'bg-nyzio-text-dim/20 text-nyzio-text-dim',
    error: 'bg-nyzio-red/20 text-nyzio-red',
    unavailable: 'bg-nyzio-text-dim/20 text-nyzio-text-dim',
    paid: 'text-nyzio-green',
  };
  const labels: Record<string, string> = {
    active: 'Ativo', pending: 'Pendente', paused: 'Pausado',
    error: 'Erro', unavailable: 'Indisponivel', paid: 'Pago',
  };
  return (
    <span className={`text-xs font-medium px-2 py-1 rounded-full ${styles[status] || 'bg-nyzio-text-dim/20 text-nyzio-text-dim'}`}>
      {labels[status] || status}
    </span>
  );
}

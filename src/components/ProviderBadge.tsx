const colors: Record<string, string> = {
  aws: '#FF9900',
  gcp: '#4285F4',
  azure: '#0078D4',
};

export function ProviderBadge({ provider }: { provider: string }) {
  const color = colors[provider] || '#888';
  const label = provider.toUpperCase();
  return (
    <span style={{ color }} className="font-medium text-sm">{label}</span>
  );
}

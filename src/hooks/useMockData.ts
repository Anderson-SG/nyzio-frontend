import { useState } from 'react';
import type {
  CloudIntegration,
  Recommendation,
  ServiceCost,
  Alert,
  TeamMember,
  Invoice,
  Report,
} from '../types';

const mockIntegrations: CloudIntegration[] = [
  {
    id: '1',
    provider: 'aws',
    accountName: 'prod-nyzio',
    status: 'active',
    monthlyCost: 12847,
    servicesCount: 8,
    resourcesCount: 34,
    lastSync: '5 minutos atras',
  },
  {
    id: '2',
    provider: 'gcp',
    accountName: 'nyzio-dev',
    status: 'unavailable',
    monthlyCost: 0,
    servicesCount: 0,
    resourcesCount: 0,
    lastSync: '',
  },
  {
    id: '3',
    provider: 'azure',
    accountName: 'nyzio-staging',
    status: 'unavailable',
    monthlyCost: 0,
    servicesCount: 0,
    resourcesCount: 0,
    lastSync: '',
  },
];

const mockRecommendations: Recommendation[] = [
  {
    id: '1',
    title: 'Desligar instancias EC2 ociosas',
    description: 'Foram identificadas 3 instancias t3.medium que nao registram atividade de CPU ha mais de 14 dias. Desligar ou terminar essas instancias nao afetara seus workloads de producao.',
    category: 'ec2',
    provider: 'aws',
    difficulty: 'easy',
    isQuickWin: true,
    estimatedSavings: 1200,
    implementationTime: '~5 min',
    risk: 'low',
  },
  {
    id: '2',
    title: 'Mover logs antigos para S3 Glacier',
    description: 'Identificados 847 GB de logs de aplicacao com mais de 90 dias sem acesso. Migrar para S3 Glacier reduzira o custo de armazenamento em 80%.',
    category: 's3',
    provider: 'aws',
    difficulty: 'easy',
    isQuickWin: true,
    estimatedSavings: 890,
    implementationTime: '~10 min',
    risk: 'low',
  },
  {
    id: '3',
    title: 'Comprar Reserved Instances para workloads fixos',
    description: 'Detectamos 4 instancias c4.xlarge rodando 24/7 ha mais de 3 meses. Comprar Reserved Instances com compromisso de 1 ano oferece desconto de ate 40%.',
    category: 'ec2',
    provider: 'aws',
    difficulty: 'medium',
    isQuickWin: false,
    estimatedSavings: 1330,
    implementationTime: '~2h',
    risk: 'medium',
  },
];

const mockServices: ServiceCost[] = [
  { id: '1', name: 'EC2 - Instancias', shortName: 'EC2', monthlyCost: 4230, percentage: 32.9, trend: 8, resourceCount: 12, recommendationCount: 3, potentialSavings: 1200 },
  { id: '2', name: 'S3 - Storage', shortName: 'S3', monthlyCost: 2890, percentage: 22.5, trend: -3, resourceCount: 8, recommendationCount: 1, potentialSavings: 890 },
  { id: '3', name: 'RDS - Bancos', shortName: 'RDS', monthlyCost: 2100, percentage: 16.3, trend: 12, resourceCount: 4, recommendationCount: 1, potentialSavings: 330 },
  { id: '4', name: 'CloudWatch', shortName: 'CW', monthlyCost: 1450, percentage: 11.3, trend: 24, resourceCount: 0, recommendationCount: 0, potentialSavings: 500 },
  { id: '5', name: 'Load Balancer', shortName: 'LB', monthlyCost: 980, percentage: 7.6, trend: 0, resourceCount: 3, recommendationCount: 0, potentialSavings: 0 },
  { id: '6', name: 'Outros servicos', shortName: 'Outros', monthlyCost: 1197, percentage: 9.3, trend: -5, resourceCount: 7, recommendationCount: 0, potentialSavings: 0 },
];

const mockAlerts: Alert[] = [
  { id: '1', name: 'Custo mensal ultrapassa R$ 15.000', provider: 'AWS - prod-nyzio', channels: ['Email', 'In-app'], frequency: 'Diaria', status: 'active', icon: 'warning' },
  { id: '2', name: 'Variacao > 20% em relacao ao mes anterior', provider: 'Todas as clouds', channels: ['Email'], frequency: 'Imediata', status: 'active', icon: 'trend' },
  { id: '3', name: 'Nova recomendacao de economia disponivel', provider: 'Todas as clouds', channels: ['In-app'], frequency: 'Semanal', status: 'paused', icon: 'bell' },
];

const mockTeam: TeamMember[] = [
  { id: '1', name: 'Anderson Goncalves', email: 'anderson.coder@gmail.com', role: 'owner', status: 'active', initials: 'AG', avatarColor: '#4634fd' },
  { id: '2', name: 'Joao Dev', email: 'joao@catniplabs.com', role: 'admin', status: 'pending', initials: 'JD', avatarColor: '#22c55e' },
];

const mockInvoices: Invoice[] = [
  { id: 'FAT-001', date: '15 Mai 2026', amount: 49.0, status: 'paid' },
];

const mockReports: Report[] = [
  { id: '1', name: 'Relatorio_Maio_2026.pdf', period: '01-31/05/2026', provider: 'AWS', format: 'pdf', generatedAt: '30 Mai, 14:30' },
  { id: '2', name: 'Analise_Abril_2026.csv', period: '01-30/04/2026', provider: 'AWS', format: 'csv', generatedAt: '01 Mai, 09:00' },
];

export function useMockData() {
  const [integrations] = useState(mockIntegrations);
  const [recommendations] = useState(mockRecommendations);
  const [services] = useState(mockServices);
  const [alerts] = useState(mockAlerts);
  const [team] = useState(mockTeam);
  const [invoices] = useState(mockInvoices);
  const [reports] = useState(mockReports);

  const totalMonthlyCost = 12847;
  const totalPotentialSavings = 3420;
  const savingsPercentage = 26.6;

  return {
    integrations,
    recommendations,
    services,
    alerts,
    team,
    invoices,
    reports,
    totalMonthlyCost,
    totalPotentialSavings,
    savingsPercentage,
  };
}

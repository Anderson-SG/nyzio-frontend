export interface CloudIntegration {
  id: string;
  provider: 'aws' | 'gcp' | 'azure';
  accountName: string;
  status: 'active' | 'pending' | 'error' | 'unavailable';
  monthlyCost: number;
  servicesCount: number;
  resourcesCount: number;
  lastSync: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: 'ec2' | 's3' | 'rds' | 'lambda' | 'cloudwatch' | 'loadbalancer' | 'other';
  provider: 'aws' | 'gcp' | 'azure';
  difficulty: 'easy' | 'medium' | 'hard';
  isQuickWin: boolean;
  estimatedSavings: number;
  implementationTime: string;
  risk: 'low' | 'medium' | 'high';
}

export interface ServiceCost {
  id: string;
  name: string;
  shortName: string;
  monthlyCost: number;
  percentage: number;
  trend: number;
  resourceCount: number;
  recommendationCount: number;
  potentialSavings: number;
}

export interface Alert {
  id: string;
  name: string;
  provider: string;
  channels: string[];
  frequency: string;
  status: 'active' | 'paused';
  icon: 'warning' | 'trend' | 'bell';
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'viewer';
  status: 'active' | 'pending';
  initials: string;
  avatarColor: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
}

export interface Report {
  id: string;
  name: string;
  period: string;
  provider: string;
  format: 'pdf' | 'csv';
  generatedAt: string;
}

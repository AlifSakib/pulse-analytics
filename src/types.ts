export type TimeRangePreset = 'today' | '7d' | '30d' | '90d' | 'qtd' | 'ytd' | 'custom';

export type EventCategory = 'all' | 'billing' | 'auth' | 'webhook' | 'error' | 'infra';

export interface KpiMetric {
  id: string;
  title: string;
  value: number;
  formattedValue: string;
  previousValue: number;
  deltaPercent: number;
  trend: 'up' | 'down' | 'neutral';
  isPositive: boolean;
  prefix?: string;
  suffix?: string;
  subtext: string;
  sparklineData: number[];
  benchmark?: string;
}

export interface TelemetryPoint {
  id: string;
  label: string;
  fullDate: string;
  revenue: number;
  activeUsers: number;
  sessionDurationSec: number;
  conversionRate: number;
  requestsPerSec: number;
  latencyMs: number;
}

export interface MrrBreakdownPoint {
  date: string;
  newMrr: number;
  expansionMrr: number;
  contractionMrr: number;
  churnedMrr: number;
  netNewMrr: number;
  totalMrr: number;
}

export interface UserGrowthPoint {
  date: string;
  dau: number;
  mau: number;
  sessionDurationMin: number;
  bounceRatePercent: number;
}

export interface LiveEvent {
  id: string;
  timestamp: string;
  timeAgo: string;
  type: 'subscription_created' | 'plan_upgraded' | 'invoice_paid' | 'trial_started' | 'api_webhook_failed' | 'user_login' | 'churn_alert' | 'infra_latency_spike';
  category: 'billing' | 'auth' | 'webhook' | 'error' | 'infra';
  title: string;
  description: string;
  customerName: string;
  customerEmail: string;
  company?: string;
  amount?: number;
  plan?: 'Starter' | 'Pro' | 'Team' | 'Enterprise';
  status: 'success' | 'warning' | 'error' | 'info';
  latencyMs?: number;
  rawPayload: Record<string, any>;
}

export interface CohortRow {
  cohort: string;
  cohortLabel: string;
  users: number;
  retention: number[]; // e.g. [100, 78, 64, 58, 55, 52, ...]
}

export interface FunnelStage {
  step: number;
  name: string;
  description: string;
  visitors: number;
  conversionRate: number; // percentage from previous
  overallConversionRate: number; // percentage from initial
  dropoffRate: number;
  dropoffCount: number;
  avgDuration: string;
  revenuePotential: string;
}

export interface GeoDistribution {
  code: string;
  country: string;
  flag: string;
  users: number;
  mrr: number;
  conversionRate: number;
  sharePercent: number;
}

export interface DeviceDistribution {
  device: string;
  percentage: number;
  count: number;
  color: string;
}

export interface BrowserDistribution {
  browser: string;
  percentage: number;
  color: string;
}

export interface ServiceHealth {
  id: string;
  name: string;
  type: string;
  region: string;
  status: 'operational' | 'degraded' | 'outage';
  uptimePercent: number;
  p50: number;
  p95: number;
  p99: number;
  requestsPerSec: number;
  errorRatePercent: number;
}

export interface SystemIncident {
  id: string;
  title: string;
  severity: 'minor' | 'major' | 'critical' | 'resolved';
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  timestamp: string;
  duration: string;
  affectedService: string;
  summary: string;
}

export interface CustomerTransaction {
  id: string;
  invoiceId: string;
  customerName: string;
  email: string;
  company: string;
  plan: 'Starter' | 'Pro' | 'Team' | 'Enterprise';
  billingInterval: 'monthly' | 'annual';
  amount: number;
  status: 'Paid' | 'Pending' | 'Trial' | 'Failed' | 'Refunded';
  date: string;
  country: string;
  countryCode: string;
  ltv: number;
  healthScore: number;
}

export interface ScenarioSimulationConfig {
  priceChangePercent: number;
  churnDeltaPercent: number;
  leadGrowthPercent: number;
  expansionDeltaPercent: number;
}

import {
  TimeRangePreset,
  KpiMetric,
  TelemetryPoint,
  MrrBreakdownPoint,
  UserGrowthPoint,
  LiveEvent,
  CohortRow,
  FunnelStage,
  GeoDistribution,
  DeviceDistribution,
  BrowserDistribution,
  ServiceHealth,
  SystemIncident,
  CustomerTransaction,
} from '../types';

export const TIME_RANGE_LABELS: Record<TimeRangePreset, string> = {
  today: 'Today (Live)',
  '7d': 'Last 7 Days',
  '30d': 'Last 30 Days',
  '90d': 'Last 90 Days',
  qtd: 'Quarter to Date',
  ytd: 'Year to Date',
  custom: 'Custom Range',
};

// Generate time-sliced telemetry data matching the screenshot P1-P15 aesthetic + multi-metric support
export function generateTelemetryTrajectory(range: TimeRangePreset): TelemetryPoint[] {
  const pointsCount = range === 'today' ? 12 : range === '7d' ? 7 : range === '30d' ? 15 : range === '90d' ? 15 : 12;
  
  const baseRevenue = range === 'today' ? 3200 : range === '7d' ? 12400 : range === '30d' ? 84230 : range === '90d' ? 245800 : 412000;
  const baseUsers = range === 'today' ? 2400 : range === '7d' ? 6800 : range === '30d' ? 18420 : range === '90d' ? 42600 : 78900;
  
  const results: TelemetryPoint[] = [];

  // Trajectory curve values inspired by the UI screenshot progression (growing upward with natural variance)
  const trajectoryScales = [
    0.28, 0.38, 0.52, 0.48, 0.62, 0.74, 0.79, 0.86, 0.88, 0.90, 0.91, 0.93, 0.95, 0.98, 1.00
  ];

  for (let i = 0; i < pointsCount; i++) {
    const scale = trajectoryScales[Math.min(i, trajectoryScales.length - 1)];
    const variance = (Math.sin(i * 1.3) * 0.05);
    const effectiveScale = Math.max(0.15, scale + variance);

    let label = `P${i + 1}`;
    if (range === '7d') {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      label = days[i % 7];
    } else if (range === 'today') {
      label = `${(i * 2)}:00`;
    }

    const rev = Math.round((baseRevenue / pointsCount) * (1 + (effectiveScale - 0.5) * 1.4));
    const users = Math.round((baseUsers / pointsCount) * (1 + (effectiveScale - 0.5) * 1.2));
    const duration = Math.round(240 + Math.sin(i) * 45); // ~4m-5m
    const conv = Number((3.2 + (i / pointsCount) * 0.9 + (Math.sin(i * 2) * 0.15)).toFixed(2));
    const rps = Math.round(180 + effectiveScale * 350 + Math.random() * 20);
    const latency = Math.round(38 + (1 - effectiveScale) * 12 + Math.random() * 5);

    results.push({
      id: `pt-${i}`,
      label,
      fullDate: `Period ${i + 1}`,
      revenue: rev,
      activeUsers: users,
      sessionDurationSec: duration,
      conversionRate: conv,
      requestsPerSec: rps,
      latencyMs: latency,
    });
  }

  return results;
}

export function getKpisForRange(range: TimeRangePreset): {
  revenue: KpiMetric;
  users: KpiMetric;
  sessionTime: KpiMetric;
  conversion: KpiMetric;
  nrr: KpiMetric;
  cacLtv: KpiMetric;
} {
  const configs: Record<TimeRangePreset, any> = {
    today: {
      revenue: 4180,
      prevRev: 3650,
      users: 3240,
      prevUsers: 2780,
      sessionSec: 262, // 4m 22s
      prevSessionSec: 270,
      conv: 4.12,
      prevConv: 3.90,
    },
    '7d': {
      revenue: 29450,
      prevRev: 25800,
      users: 8940,
      prevUsers: 7600,
      sessionSec: 284,
      prevSessionSec: 278,
      conv: 3.95,
      prevConv: 3.82,
    },
    '30d': {
      revenue: 84230,
      prevRev: 73756,
      users: 18420,
      prevUsers: 15036,
      sessionSec: 272, // 4m 32s
      prevSessionSec: 277,
      conv: 3.84,
      prevConv: 3.78,
    },
    '90d': {
      revenue: 246800,
      prevRev: 209150,
      users: 48950,
      prevUsers: 41200,
      sessionSec: 288,
      prevSessionSec: 265,
      conv: 3.92,
      prevConv: 3.65,
    },
    qtd: {
      revenue: 172900,
      prevRev: 148000,
      users: 36200,
      prevUsers: 30800,
      sessionSec: 280,
      prevSessionSec: 270,
      conv: 3.88,
      prevConv: 3.70,
    },
    ytd: {
      revenue: 684500,
      prevRev: 543000,
      users: 114200,
      prevUsers: 88500,
      sessionSec: 295,
      prevSessionSec: 260,
      conv: 4.05,
      prevConv: 3.55,
    },
    custom: {
      revenue: 92400,
      prevRev: 81200,
      users: 21300,
      prevUsers: 18500,
      sessionSec: 275,
      prevSessionSec: 270,
      conv: 3.86,
      prevConv: 3.74,
    },
  };

  const cfg = configs[range] || configs['30d'];

  const revDelta = Number((((cfg.revenue - cfg.prevRev) / cfg.prevRev) * 100).toFixed(1));
  const userDelta = Number((((cfg.users - cfg.prevUsers) / cfg.prevUsers) * 100).toFixed(1));
  const sessionDelta = Number((((cfg.sessionSec - cfg.prevSessionSec) / cfg.prevSessionSec) * 100).toFixed(1));
  const convDelta = Number((cfg.conv - cfg.prevConv).toFixed(1));

  const formatSession = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  return {
    revenue: {
      id: 'mrr-revenue',
      title: 'Total Revenue',
      value: cfg.revenue,
      formattedValue: `$${cfg.revenue.toLocaleString()}`,
      previousValue: cfg.prevRev,
      deltaPercent: revDelta,
      trend: revDelta >= 0 ? 'up' : 'down',
      isPositive: revDelta >= 0,
      prefix: '$',
      subtext: 'vs. previous cycle',
      sparklineData: [45, 52, 48, 65, 72, 80, 84],
      benchmark: 'ARR Run-Rate: $' + ((cfg.revenue * 12).toLocaleString()),
    },
    users: {
      id: 'active-users',
      title: 'Active Users',
      value: cfg.users,
      formattedValue: cfg.users.toLocaleString(),
      previousValue: cfg.prevUsers,
      deltaPercent: userDelta,
      trend: userDelta >= 0 ? 'up' : 'down',
      isPositive: userDelta >= 0,
      subtext: 'vs. previous cycle',
      sparklineData: [12, 14, 13, 16, 17, 18, 18.4],
      benchmark: 'DAU/MAU Ratio: 68.4%',
    },
    sessionTime: {
      id: 'avg-session',
      title: 'Avg Session Time',
      value: cfg.sessionSec,
      formattedValue: formatSession(cfg.sessionSec),
      previousValue: cfg.prevSessionSec,
      deltaPercent: sessionDelta,
      trend: sessionDelta >= 0 ? 'up' : 'down',
      isPositive: sessionDelta >= 0,
      subtext: 'vs. previous cycle',
      sparklineData: [260, 270, 268, 275, 274, 276, 272],
      benchmark: 'Engagement Index: 9.4/10',
    },
    conversion: {
      id: 'conversion-rate',
      title: 'Conversion Rate',
      value: cfg.conv,
      formattedValue: `${cfg.conv}%`,
      previousValue: cfg.prevConv,
      deltaPercent: convDelta,
      trend: convDelta >= 0 ? 'up' : 'down',
      isPositive: convDelta >= 0,
      suffix: '%',
      subtext: 'vs. previous cycle',
      sparklineData: [3.4, 3.5, 3.6, 3.7, 3.8, 3.82, 3.84],
      benchmark: 'Industry Benchmark: 2.8%',
    },
    nrr: {
      id: 'net-retention',
      title: 'Net Revenue Retention (NRR)',
      value: 114.2,
      formattedValue: '114.2%',
      previousValue: 109.8,
      deltaPercent: 4.4,
      trend: 'up',
      isPositive: true,
      suffix: '%',
      subtext: 'Annual cohort retention',
      sparklineData: [102, 105, 108, 110, 112, 113, 114.2],
      benchmark: 'Target: >110% (Top Quartile)',
    },
    cacLtv: {
      id: 'cac-ltv-ratio',
      title: 'LTV / CAC Ratio',
      value: 13.1,
      formattedValue: '13.1x',
      previousValue: 11.8,
      deltaPercent: 11.0,
      trend: 'up',
      isPositive: true,
      subtext: 'LTV $1,860 / CAC $142',
      sparklineData: [9.2, 10.4, 11.1, 11.8, 12.4, 12.8, 13.1],
      benchmark: 'Healthy: >3.0x',
    },
  };
}

export const MRR_BREAKDOWN_DATA: MrrBreakdownPoint[] = [
  { date: 'Jan', newMrr: 12400, expansionMrr: 6800, contractionMrr: -1200, churnedMrr: -2100, netNewMrr: 15900, totalMrr: 54200 },
  { date: 'Feb', newMrr: 14200, expansionMrr: 7400, contractionMrr: -1400, churnedMrr: -1900, netNewMrr: 18300, totalMrr: 59800 },
  { date: 'Mar', newMrr: 15800, expansionMrr: 8100, contractionMrr: -1100, churnedMrr: -2300, netNewMrr: 20500, totalMrr: 64900 },
  { date: 'Apr', newMrr: 16900, expansionMrr: 9200, contractionMrr: -1600, churnedMrr: -2050, netNewMrr: 22450, totalMrr: 69400 },
  { date: 'May', newMrr: 18400, expansionMrr: 10400, contractionMrr: -1500, churnedMrr: -2200, netNewMrr: 25100, totalMrr: 74100 },
  { date: 'Jun', newMrr: 21100, expansionMrr: 11800, contractionMrr: -1800, churnedMrr: -2400, netNewMrr: 28700, totalMrr: 79200 },
  { date: 'Jul', newMrr: 23600, expansionMrr: 13200, contractionMrr: -1700, churnedMrr: -2150, netNewMrr: 32950, totalMrr: 84230 },
];

export const USER_GROWTH_SERIES: UserGrowthPoint[] = [
  { date: 'Week 1', dau: 12400, mau: 38200, sessionDurationMin: 4.2, bounceRatePercent: 24.1 },
  { date: 'Week 2', dau: 13800, mau: 40900, sessionDurationMin: 4.3, bounceRatePercent: 23.4 },
  { date: 'Week 3', dau: 14900, mau: 43100, sessionDurationMin: 4.5, bounceRatePercent: 22.8 },
  { date: 'Week 4', dau: 16100, mau: 45600, sessionDurationMin: 4.6, bounceRatePercent: 21.9 },
  { date: 'Week 5', dau: 17300, mau: 48000, sessionDurationMin: 4.7, bounceRatePercent: 21.2 },
  { date: 'Week 6', dau: 18420, mau: 51200, sessionDurationMin: 4.8, bounceRatePercent: 20.6 },
];

export const CONVERSION_FUNNEL_DATA: FunnelStage[] = [
  {
    step: 1,
    name: 'Website Visitors',
    description: 'Unique landing page and documentation hits',
    visitors: 124500,
    conversionRate: 100,
    overallConversionRate: 100,
    dropoffRate: 0,
    dropoffCount: 0,
    avgDuration: '0m',
    revenuePotential: '$1.24M',
  },
  {
    step: 2,
    name: 'Free Trial Signups',
    description: '14-day Pro tier interactive sandboxes created',
    visitors: 14940,
    conversionRate: 12.0,
    overallConversionRate: 12.0,
    dropoffRate: 88.0,
    dropoffCount: 109560,
    avgDuration: '2.4 mins',
    revenuePotential: '$448K',
  },
  {
    step: 3,
    name: 'Onboarding Completed',
    description: 'API key generated + first telemetry payload ingested',
    visitors: 8964,
    conversionRate: 60.0,
    overallConversionRate: 7.2,
    dropoffRate: 40.0,
    dropoffCount: 5976,
    avgDuration: '1.2 days',
    revenuePotential: '$268K',
  },
  {
    step: 4,
    name: 'Paid Subscription',
    description: 'Converted to monthly / annual Starter or Pro plan',
    visitors: 4780,
    conversionRate: 53.3,
    overallConversionRate: 3.84,
    dropoffRate: 46.7,
    dropoffCount: 4184,
    avgDuration: '11.8 days',
    revenuePotential: '$143K',
  },
  {
    step: 5,
    name: 'Enterprise Tier',
    description: 'High-volume custom contracts with dedicated VPC & SLA',
    visitors: 760,
    conversionRate: 15.9,
    overallConversionRate: 0.61,
    dropoffRate: 84.1,
    dropoffCount: 4020,
    avgDuration: '34.2 days',
    revenuePotential: '$380K',
  },
];

export const RETENTION_COHORT_DATA: CohortRow[] = [
  { cohort: '2026-01', cohortLabel: 'Jan 2026', users: 1840, retention: [100, 84, 76, 71, 68, 66, 64, 63] },
  { cohort: '2026-02', cohortLabel: 'Feb 2026', users: 2120, retention: [100, 86, 79, 74, 70, 68, 67] },
  { cohort: '2026-03', cohortLabel: 'Mar 2026', users: 2450, retention: [100, 88, 81, 77, 73, 71] },
  { cohort: '2026-04', cohortLabel: 'Apr 2026', users: 2890, retention: [100, 89, 83, 79, 76] },
  { cohort: '2026-05', cohortLabel: 'May 2026', users: 3340, retention: [100, 91, 85, 82] },
  { cohort: '2026-06', cohortLabel: 'Jun 2026', users: 3910, retention: [100, 92, 87] },
  { cohort: '2026-07', cohortLabel: 'Jul 2026', users: 4480, retention: [100, 94] },
  { cohort: '2026-08', cohortLabel: 'Aug 2026', users: 5120, retention: [100] },
];

export const GEO_DISTRIBUTION_DATA: GeoDistribution[] = [
  { code: 'US', country: 'United States', flag: '🇺🇸', users: 8940, mrr: 43800, conversionRate: 4.82, sharePercent: 52.0 },
  { code: 'GB', country: 'United Kingdom', flag: '🇬🇧', users: 2450, mrr: 12600, conversionRate: 4.10, sharePercent: 15.0 },
  { code: 'DE', country: 'Germany', flag: '🇩🇪', users: 1890, mrr: 9450, conversionRate: 3.95, sharePercent: 11.2 },
  { code: 'CA', country: 'Canada', flag: '🇨🇦', users: 1420, mrr: 6890, conversionRate: 3.70, sharePercent: 8.2 },
  { code: 'JP', country: 'Japan', flag: '🇯🇵', users: 1210, mrr: 5400, conversionRate: 3.45, sharePercent: 6.4 },
  { code: 'AU', country: 'Australia', flag: '🇦🇺', users: 980, mrr: 4120, conversionRate: 3.80, sharePercent: 4.9 },
  { code: 'FR', country: 'France', flag: '🇫🇷', users: 760, mrr: 3100, conversionRate: 3.25, sharePercent: 3.7 },
  { code: 'SG', country: 'Singapore', flag: '🇸🇬', users: 520, mrr: 2450, conversionRate: 4.15, sharePercent: 2.9 },
];

export const DEVICE_DATA: DeviceDistribution[] = [
  { device: 'Desktop (macOS / Win / Linux)', percentage: 68.4, count: 12600, color: '#3b82f6' },
  { device: 'Mobile (iOS & Android)', percentage: 24.8, count: 4568, color: '#10b981' },
  { device: 'Tablet & Embedded Displays', percentage: 6.8, count: 1252, color: '#8b5cf6' },
];

export const BROWSER_DATA: BrowserDistribution[] = [
  { browser: 'Chrome / Chromium', percentage: 61.2, color: '#3b82f6' },
  { browser: 'Safari / WebKit', percentage: 22.4, color: '#06b6d4' },
  { browser: 'Firefox Quantum', percentage: 11.1, color: '#f97316' },
  { browser: 'Arc & Edge', percentage: 5.3, color: '#a855f7' },
];

export const SERVICES_HEALTH_DATA: ServiceHealth[] = [
  {
    id: 'edge-api',
    name: 'Global Edge Ingress (Cloudflare / Fastly)',
    type: 'Edge Proxy',
    region: 'Global (310 PoPs)',
    status: 'operational',
    uptimePercent: 99.99,
    p50: 18,
    p95: 42,
    p99: 88,
    requestsPerSec: 1420,
    errorRatePercent: 0.002,
  },
  {
    id: 'core-api',
    name: 'Core Telemetry Ingestion Cluster',
    type: 'Node.js / Go microservice',
    region: 'us-east-1 (N. Virginia)',
    status: 'operational',
    uptimePercent: 99.98,
    p50: 32,
    p95: 64,
    p99: 115,
    requestsPerSec: 890,
    errorRatePercent: 0.015,
  },
  {
    id: 'database-cluster',
    name: 'Timescale / ClickHouse Telemetry Store',
    type: 'Columnar Database',
    region: 'us-east-1 (Primary Multi-AZ)',
    status: 'operational',
    uptimePercent: 100.0,
    p50: 8,
    p95: 22,
    p99: 45,
    requestsPerSec: 2100,
    errorRatePercent: 0.0,
  },
  {
    id: 'auth-gateway',
    name: 'Identity & JWT Validation Service',
    type: 'OAuth 2.1 / Session Mesh',
    region: 'Global Anycast',
    status: 'operational',
    uptimePercent: 99.99,
    p50: 12,
    p95: 28,
    p99: 52,
    requestsPerSec: 420,
    errorRatePercent: 0.005,
  },
  {
    id: 'webhook-dispatcher',
    name: 'Stripe & Third-Party Webhook Dispatcher',
    type: 'Kafka / Redis Queue',
    region: 'eu-central-1 (Frankfurt)',
    status: 'operational',
    uptimePercent: 99.95,
    p50: 45,
    p95: 98,
    p99: 180,
    requestsPerSec: 145,
    errorRatePercent: 0.04,
  },
];

export const SYSTEM_INCIDENTS: SystemIncident[] = [
  {
    id: 'inc-1092',
    title: 'Transient latency spike on EU Webhook Dispatcher',
    severity: 'minor',
    status: 'resolved',
    timestamp: 'Today at 11:24 AM',
    duration: '4m 12s',
    affectedService: 'Stripe Webhook Dispatcher',
    summary: 'Auto-scaled Redis worker replica pool after 3x burst in European morning billing runs. Zero dropped events.',
  },
  {
    id: 'inc-1088',
    title: 'Scheduled ClickHouse partition maintenance',
    severity: 'minor',
    status: 'resolved',
    timestamp: 'Yesterday at 03:00 AM',
    duration: '12m 00s',
    affectedService: 'Columnar Store',
    summary: 'Routine compression merge for historical raw telemetry points from Q1-Q2.',
  },
];

export const INITIAL_TRANSACTIONS: CustomerTransaction[] = [
  {
    id: 'tx-901',
    invoiceId: 'INV-2026-8941',
    customerName: 'Sarah Jenkins',
    email: 'sarah.j@datadrive.ai',
    company: 'DataDrive AI',
    plan: 'Enterprise',
    billingInterval: 'annual',
    amount: 5988,
    status: 'Paid',
    date: 'Just now',
    country: 'United States',
    countryCode: 'US',
    ltv: 17964,
    healthScore: 98,
  },
  {
    id: 'tx-902',
    invoiceId: 'INV-2026-8940',
    customerName: 'Marcus Vance',
    email: 'marcus@hyperlane.io',
    company: 'Hyperlane Cloud',
    plan: 'Team',
    billingInterval: 'monthly',
    amount: 249,
    status: 'Paid',
    date: '4 mins ago',
    country: 'Germany',
    countryCode: 'DE',
    ltv: 2988,
    healthScore: 94,
  },
  {
    id: 'tx-903',
    invoiceId: 'INV-2026-8939',
    customerName: 'Elena Rostova',
    email: 'elena@novatech.co',
    company: 'NovaTech UK',
    plan: 'Pro',
    billingInterval: 'monthly',
    amount: 99,
    status: 'Paid',
    date: '12 mins ago',
    country: 'United Kingdom',
    countryCode: 'GB',
    ltv: 1188,
    healthScore: 89,
  },
  {
    id: 'tx-904',
    invoiceId: 'INV-2026-8938',
    customerName: 'David Chen',
    email: 'david@synthetix.dev',
    company: 'Synthetix',
    plan: 'Starter',
    billingInterval: 'monthly',
    amount: 39,
    status: 'Trial',
    date: '28 mins ago',
    country: 'Canada',
    countryCode: 'CA',
    ltv: 468,
    healthScore: 92,
  },
  {
    id: 'tx-905',
    invoiceId: 'INV-2026-8937',
    customerName: 'Akira Takahashi',
    email: 'a.takahashi@zenith.jp',
    company: 'Zenith Labs Tokyo',
    plan: 'Enterprise',
    billingInterval: 'annual',
    amount: 11988,
    status: 'Paid',
    date: '1 hour ago',
    country: 'Japan',
    countryCode: 'JP',
    ltv: 35964,
    healthScore: 100,
  },
  {
    id: 'tx-906',
    invoiceId: 'INV-2026-8936',
    customerName: 'Chloe Dupont',
    email: 'c.dupont@aeroflux.fr',
    company: 'AeroFlux',
    plan: 'Team',
    billingInterval: 'monthly',
    amount: 249,
    status: 'Paid',
    date: '2 hours ago',
    country: 'France',
    countryCode: 'FR',
    ltv: 2490,
    healthScore: 91,
  },
  {
    id: 'tx-907',
    invoiceId: 'INV-2026-8935',
    customerName: 'Liam O’Connor',
    email: 'liam@finflow.ie',
    company: 'FinFlow Dublin',
    plan: 'Pro',
    billingInterval: 'monthly',
    amount: 99,
    status: 'Failed',
    date: '3 hours ago',
    country: 'United Kingdom',
    countryCode: 'GB',
    ltv: 891,
    healthScore: 62,
  },
  {
    id: 'tx-908',
    invoiceId: 'INV-2026-8934',
    customerName: 'Matteo Rossi',
    email: 'm.rossi@strato.it',
    company: 'Strato Net',
    plan: 'Pro',
    billingInterval: 'monthly',
    amount: 99,
    status: 'Paid',
    date: '4 hours ago',
    country: 'Germany',
    countryCode: 'DE',
    ltv: 1188,
    healthScore: 85,
  },
];

export const INITIAL_LIVE_EVENTS: LiveEvent[] = [
  {
    id: 'evt-101',
    timestamp: new Date().toLocaleTimeString(),
    timeAgo: 'Just now',
    type: 'plan_upgraded',
    category: 'billing',
    title: 'Plan Upgraded to Enterprise',
    description: 'DataDrive AI upgraded from Team ($249/mo) to Annual Enterprise ($499/mo).',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah.j@datadrive.ai',
    company: 'DataDrive AI',
    amount: 5988,
    plan: 'Enterprise',
    status: 'success',
    rawPayload: {
      event_id: 'evt_stripe_99214',
      object: 'event',
      type: 'customer.subscription.updated',
      data: {
        customer_id: 'cus_N8y71Xq',
        previous_plan: 'team_monthly_249',
        new_plan: 'enterprise_annual_5988',
        mrr_delta: '+250.00',
        seat_count: 50,
      },
    },
  },
  {
    id: 'evt-102',
    timestamp: new Date(Date.now() - 14000).toLocaleTimeString(),
    timeAgo: '14s ago',
    type: 'subscription_created',
    category: 'billing',
    title: 'New Subscription: Pro Plan',
    description: 'Marcus Vance started a new monthly Pro subscription ($99/mo).',
    customerName: 'Marcus Vance',
    customerEmail: 'marcus@hyperlane.io',
    company: 'Hyperlane Cloud',
    amount: 99,
    plan: 'Pro',
    status: 'success',
    rawPayload: {
      event_id: 'evt_stripe_99213',
      object: 'event',
      type: 'checkout.session.completed',
      data: {
        customer_id: 'cus_K419a',
        amount_total: 9900,
        currency: 'usd',
        payment_method: 'card_visa_4242',
      },
    },
  },
  {
    id: 'evt-103',
    timestamp: new Date(Date.now() - 36000).toLocaleTimeString(),
    timeAgo: '36s ago',
    type: 'trial_started',
    category: 'auth',
    title: '14-Day Free Sandbox Provisioned',
    description: 'David Chen initialized live telemetry credentials in Canada region.',
    customerName: 'David Chen',
    customerEmail: 'david@synthetix.dev',
    company: 'Synthetix',
    plan: 'Starter',
    status: 'info',
    rawPayload: {
      event_id: 'evt_auth_1092',
      type: 'user.signup.trial_active',
      data: {
        organization_id: 'org_synth_09',
        cluster_region: 'ca-central-1',
        trial_ends_at: '2026-08-29T15:42:00Z',
      },
    },
  },
  {
    id: 'evt-104',
    timestamp: new Date(Date.now() - 65000).toLocaleTimeString(),
    timeAgo: '1m ago',
    type: 'invoice_paid',
    category: 'billing',
    title: 'Recurring Invoice Paid ($249.00)',
    description: 'AeroFlux settled monthly Team tier invoice automatically.',
    customerName: 'Chloe Dupont',
    customerEmail: 'c.dupont@aeroflux.fr',
    company: 'AeroFlux',
    amount: 249,
    plan: 'Team',
    status: 'success',
    rawPayload: {
      event_id: 'evt_stripe_99210',
      type: 'invoice.payment_succeeded',
      data: {
        invoice_id: 'in_10941A',
        charge_id: 'ch_8910x',
        auto_reconciled: true,
      },
    },
  },
  {
    id: 'evt-105',
    timestamp: new Date(Date.now() - 110000).toLocaleTimeString(),
    timeAgo: '2m ago',
    type: 'api_webhook_failed',
    category: 'webhook',
    title: 'Webhook Delivery Retry (HTTP 502)',
    description: 'Endpoint https://api.finflow.ie/webhooks timed out after 5000ms. Enqueued for exponential backoff retry 2/5.',
    customerName: 'Liam O’Connor',
    customerEmail: 'liam@finflow.ie',
    company: 'FinFlow Dublin',
    status: 'warning',
    latencyMs: 5002,
    rawPayload: {
      event_id: 'evt_wh_fail_441',
      endpoint: 'https://api.finflow.ie/webhooks',
      http_status: 502,
      retry_attempt: 2,
      next_retry_in_sec: 30,
    },
  },
];

// Event generator helper for simulation
export function generateRandomEvent(): LiveEvent {
  const eventTemplates = [
    {
      type: 'subscription_created' as const,
      category: 'billing' as const,
      title: 'New Subscription: Team Plan',
      description: 'Auto-provisioned 10-seat license for Acme Cloud.',
      customerName: 'Rachel Green',
      customerEmail: 'rachel@acmecloud.tech',
      company: 'Acme Cloud',
      amount: 249,
      plan: 'Team' as const,
      status: 'success' as const,
    },
    {
      type: 'plan_upgraded' as const,
      category: 'billing' as const,
      title: 'Enterprise Upgrade: +25 Seats',
      description: 'ScaleMatrix added dedicated audit log retention and 25 seats.',
      customerName: 'Jason Wu',
      customerEmail: 'j.wu@scalematrix.com',
      company: 'ScaleMatrix',
      amount: 499,
      plan: 'Enterprise' as const,
      status: 'success' as const,
    },
    {
      type: 'invoice_paid' as const,
      category: 'billing' as const,
      title: 'Invoice Auto-Settled ($99.00)',
      description: 'Monthly Pro subscription renewal cleared through Stripe.',
      customerName: 'Oliver Smith',
      customerEmail: 'oliver@smithanalytics.uk',
      company: 'Smith Analytics',
      amount: 99,
      plan: 'Pro' as const,
      status: 'success' as const,
    },
    {
      type: 'trial_started' as const,
      category: 'auth' as const,
      title: 'New Developer Sandbox Created',
      description: 'Github OAuth verified; ingested sample OpenTelemetry trace stream.',
      customerName: 'Viktor Meyer',
      customerEmail: 'viktor@stackpulse.de',
      company: 'StackPulse Berlin',
      plan: 'Starter' as const,
      status: 'info' as const,
    },
    {
      type: 'user_login' as const,
      category: 'auth' as const,
      title: 'Multi-Factor Auth Verified',
      description: 'Hardware security key login from Tokyo, Japan.',
      customerName: 'Kenji Sato',
      customerEmail: 'sato@nexus-cloud.jp',
      company: 'Nexus Cloud',
      status: 'info' as const,
    },
    {
      type: 'infra_latency_spike' as const,
      category: 'infra' as const,
      title: 'Ingress Telemetry P99 Spike (142ms)',
      description: 'US-West edge node observed transient 1.8x request spike. Auto-routed via Anycast.',
      customerName: 'System Monitor',
      customerEmail: 'telemetry-bot@internal.pulse',
      status: 'warning' as const,
      latencyMs: 142,
    },
  ];

  const choice = eventTemplates[Math.floor(Math.random() * eventTemplates.length)];
  const id = `evt-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  
  return {
    id,
    timestamp: new Date().toLocaleTimeString(),
    timeAgo: 'Just now',
    type: choice.type,
    category: choice.category,
    title: choice.title,
    description: choice.description,
    customerName: choice.customerName,
    customerEmail: choice.customerEmail,
    company: choice.company,
    amount: choice.amount,
    plan: choice.plan,
    status: choice.status,
    latencyMs: choice.latencyMs,
    rawPayload: {
      event_id: id,
      timestamp: new Date().toISOString(),
      source: 'pulse_realtime_ingest_v2',
      customer: {
        name: choice.customerName,
        email: choice.customerEmail,
        company: choice.company,
      },
      telemetry: {
        region: ['us-east-1', 'eu-west-1', 'ap-northeast-1', 'us-west-2'][Math.floor(Math.random() * 4)],
        duration_ms: choice.latencyMs || Math.floor(Math.random() * 40) + 12,
        status_code: choice.status === 'warning' ? 429 : 200,
      },
    },
  };
}

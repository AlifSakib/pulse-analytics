import React from 'react';
import {
  DollarSign,
  Users,
  Activity,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Zap,
  Info,
} from 'lucide-react';
import { KpiMetric } from '../types';

interface ExecutiveKpiGridProps {
  kpis: {
    revenue: KpiMetric;
    users: KpiMetric;
    sessionTime: KpiMetric;
    conversion: KpiMetric;
    nrr: KpiMetric;
    cacLtv: KpiMetric;
  };
  onSelectMetric?: (metricId: string) => void;
}

export const ExecutiveKpiGrid: React.FC<ExecutiveKpiGridProps> = ({ kpis, onSelectMetric }) => {
  // Mini SVG Sparkline generator
  const renderSparkline = (data: number[], isPositive: boolean) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 80;
    const height = 24;
    const points = data
      .map((val, idx) => {
        const x = (idx / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * (height - 4) - 2;
        return `${x},${y}`;
      })
      .join(' ');

    const strokeColor = isPositive ? '#10b981' : '#f43f5e';

    return (
      <svg className="w-20 h-6 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  const primaryCards = [
    {
      kpi: kpis.revenue,
      icon: DollarSign,
      iconBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      description: 'Gross recurring volume and contracted billings',
    },
    {
      kpi: kpis.users,
      icon: Users,
      iconBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      description: 'Daily and weekly active workspace members',
    },
    {
      kpi: kpis.sessionTime,
      icon: Activity,
      iconBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      description: 'Average active console telemetry engagement',
    },
    {
      kpi: kpis.conversion,
      icon: TrendingUp,
      iconBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      description: 'Visitor to paid active subscription conversion',
    },
  ];

  const secondaryCards = [
    {
      kpi: kpis.nrr,
      icon: ShieldCheck,
      iconBg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
      badge: 'Top Tier',
    },
    {
      kpi: kpis.cacLtv,
      icon: Zap,
      iconBg: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
      badge: '13.1x Ratio',
    },
  ];

  return (
    <div className="space-y-4">
      {/* 4 Core Summary Cards (Exactly matching screenshot layout and styling) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {primaryCards.map(({ kpi, icon: Icon, iconBg }) => {
          const isPositive = kpi.isPositive;
          const deltaSign = kpi.deltaPercent >= 0 ? '+' : '';

          return (
            <div
              key={kpi.id}
              id={`kpi-card-${kpi.id}`}
              onClick={() => onSelectMetric?.(kpi.id)}
              className="relative group rounded-xl bg-slate-900/90 border border-slate-800/90 p-5 hover:border-slate-700 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:shadow-blue-950/20"
            >
              {/* Header: Title & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                  {kpi.title}
                </span>
                <div className={`p-1.5 rounded-lg ${iconBg}`}>
                  <Icon className="w-4 h-4 text-blue-400" />
                </div>
              </div>

              {/* Metric Value */}
              <div className="mb-2.5">
                <div className="text-2xl lg:text-3xl font-bold tracking-tight text-white font-mono">
                  {kpi.formattedValue}
                </div>
              </div>

              {/* Delta Comparison & Mini Sparkline */}
              <div className="flex items-center justify-between">
                <div
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    isPositive ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {isPositive ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {deltaSign}
                    {kpi.deltaPercent}%
                  </span>
                </div>

                {renderSparkline(kpi.sparklineData, isPositive)}
              </div>

              {/* Benchmark info */}
              {kpi.benchmark && (
                <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{kpi.benchmark}</span>
                  <Info className="w-3 h-3 opacity-60" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Secondary Benchmark Cards (NRR & LTV:CAC) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {secondaryCards.map(({ kpi, icon: Icon, iconBg, badge }) => (
          <div
            key={kpi.id}
            id={`kpi-sec-${kpi.id}`}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/80 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-medium text-slate-400">{kpi.title}</h4>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {badge}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{kpi.subtext}</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-lg font-bold font-mono text-white">{kpi.formattedValue}</span>
              <div className="text-[11px] font-medium text-emerald-400 flex items-center justify-end gap-0.5">
                <ArrowUpRight className="w-3 h-3" />
                <span>+{kpi.deltaPercent}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

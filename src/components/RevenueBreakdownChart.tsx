import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { MRR_BREAKDOWN_DATA } from '../data/mockData';
import { Layers, PieChart as PieIcon, ShieldAlert, ArrowUpRight } from 'lucide-react';

export const RevenueBreakdownChart: React.FC = () => {
  const [viewTab, setViewTab] = useState<'mrr_components' | 'plan_tiers'>('mrr_components');

  const PLAN_TIER_DATA = [
    { name: 'Enterprise Tier', value: 38200, count: 76, color: '#3b82f6', arpu: '$502/mo' },
    { name: 'Team Plan', value: 24900, count: 100, color: '#6366f1', arpu: '$249/mo' },
    { name: 'Pro Plan', value: 16830, count: 170, color: '#10b981', arpu: '$99/mo' },
    { name: 'Starter Plan', value: 4300, count: 110, color: '#f59e0b', arpu: '$39/mo' },
  ];

  const CustomMrrTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-xl bg-slate-900/95 border border-slate-700/80 p-3.5 shadow-2xl backdrop-blur-md min-w-[200px] text-xs">
          <div className="font-bold text-white font-mono pb-1 mb-2 border-b border-slate-800 flex justify-between">
            <span>{label} 2026</span>
            <span className="text-blue-400">Total: ${(data.totalMrr).toLocaleString()}</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-emerald-400">
              <span>+ New MRR:</span>
              <span className="font-mono font-semibold">+${data.newMrr.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-blue-400">
              <span>+ Expansion MRR:</span>
              <span className="font-mono font-semibold">+${data.expansionMrr.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-amber-400">
              <span>- Contraction:</span>
              <span className="font-mono font-semibold">${data.contractionMrr.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-rose-400">
              <span>- Churned MRR:</span>
              <span className="font-mono font-semibold">${data.churnedMrr.toLocaleString()}</span>
            </div>
            <div className="pt-2 mt-2 border-t border-slate-800 flex justify-between font-bold text-white">
              <span>Net New MRR:</span>
              <span className="font-mono text-emerald-300">+${data.netNewMrr.toLocaleString()}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      id="revenue-breakdown-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Revenue & MRR Dynamics Breakdown
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Decomposition of Monthly Recurring Revenue (New, Expansion, Churn & Contraction)
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
          <button
            onClick={() => setViewTab('mrr_components')}
            id="revenue-view-mrr-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              viewTab === 'mrr_components'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            MRR Waterfall
          </button>
          <button
            onClick={() => setViewTab('plan_tiers')}
            id="revenue-view-tiers-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              viewTab === 'plan_tiers'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Plan Distribution
          </button>
        </div>
      </div>

      {viewTab === 'mrr_components' ? (
        <div>
          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={MRR_BREAKDOWN_DATA}
                margin={{ top: 15, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomMrrTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  wrapperStyle={{ paddingBottom: '12px', fontSize: '11px' }}
                />
                <Bar dataKey="newMrr" name="New MRR" fill="#10b981" stackId="gain" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="expansionMrr" name="Expansion MRR" fill="#3b82f6" stackId="gain" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="churnedMrr" name="Churned MRR" fill="#f43f5e" stackId="loss" radius={[0, 0, 4, 4]} maxBarSize={32} />
                <Bar dataKey="contractionMrr" name="Contraction" fill="#f59e0b" stackId="loss" radius={[0, 0, 4, 4]} maxBarSize={32} />
                <Line
                  type="monotone"
                  dataKey="netNewMrr"
                  name="Net New MRR"
                  stroke="#a855f7"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#a855f7' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-800">
            <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[11px] text-emerald-400 font-medium">New MRR (Jul)</span>
              <p className="text-base font-bold font-mono text-white mt-0.5">+$23,600</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[11px] text-blue-400 font-medium">Expansion MRR</span>
              <p className="text-base font-bold font-mono text-white mt-0.5">+$13,200</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[11px] text-rose-400 font-medium">Churn Impact</span>
              <p className="text-base font-bold font-mono text-white mt-0.5">-$2,150</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80">
              <span className="text-[11px] text-purple-400 font-medium">Net MRR Velocity</span>
              <p className="text-base font-bold font-mono text-white mt-0.5">+$32,950</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PLAN_TIER_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {PLAN_TIER_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Monthly Volume']}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    fontSize: '12px',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Subscription Plan Contribution
            </h4>
            {PLAN_TIER_DATA.map((tier) => (
              <div
                key={tier.name}
                className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tier.color }} />
                  <div>
                    <p className="font-semibold text-white">{tier.name}</p>
                    <p className="text-[11px] text-slate-400">{tier.count} workspaces • ARPU {tier.arpu}</p>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <p className="font-bold text-white">${tier.value.toLocaleString()}</p>
                  <p className="text-[11px] text-slate-400">
                    {((tier.value / 84230) * 100).toFixed(1)}% share
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

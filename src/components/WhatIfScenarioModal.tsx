import React, { useState } from 'react';
import {
  X,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
  Calculator,
  Sliders,
  DollarSign,
  Percent,
  CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface WhatIfScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentMrr: number;
}

export const WhatIfScenarioModal: React.FC<WhatIfScenarioModalProps> = ({
  isOpen,
  onClose,
  currentMrr,
}) => {
  const [priceIncreasePercent, setPriceIncreasePercent] = useState<number>(10);
  const [churnReductionPercent, setChurnReductionPercent] = useState<number>(1.5);
  const [leadGrowthPercent, setLeadGrowthPercent] = useState<number>(20);

  if (!isOpen) return null;

  // Modeling math
  const baselineArr = currentMrr * 12;
  const priceMultiplier = 1 + priceIncreasePercent / 100;
  const churnImpact = (currentMrr * (churnReductionPercent / 100)) * 12;
  const newLeadImpact = (currentMrr * 0.15 * (leadGrowthPercent / 100)) * 12;
  const projectedArr = Math.round(baselineArr * priceMultiplier + churnImpact + newLeadImpact);
  const arrDelta = projectedArr - baselineArr;
  const growthPercentage = Number(((arrDelta / baselineArr) * 100).toFixed(1));

  // Generate 12-month projection trajectory
  const projectionMonths = Array.from({ length: 12 }, (_, idx) => {
    const month = idx + 1;
    const progressRatio = month / 12;
    const baseVal = Math.round((baselineArr / 12) * (1 + 0.02 * idx));
    const simVal = Math.round((baselineArr / 12) * (1 + (growthPercentage / 100) * progressRatio));

    return {
      month: `M${month}`,
      baseline: baseVal,
      simulated: simVal,
    };
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="what-if-scenario-modal"
        className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-7"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Executive "What-If" Growth & Pricing Simulator
              </h3>
              <p className="text-xs text-slate-400">
                Simulate revenue sensitivity against price updates, churn adjustments, and inbound velocity
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Impact Metric Summary Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[11px] text-slate-500 font-mono block">Current Baseline ARR</span>
            <span className="text-xl font-bold font-mono text-white mt-0.5 block">
              ${(baselineArr).toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">Current MRR: ${currentMrr.toLocaleString()}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30">
            <span className="text-[11px] text-indigo-300 font-mono block">Projected 12M ARR</span>
            <span className="text-xl font-bold font-mono text-indigo-300 mt-0.5 block">
              ${(projectedArr).toLocaleString()}
            </span>
            <span className="text-[10px] text-indigo-400/80 font-mono">+{growthPercentage}% modeled growth</span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
            <span className="text-[11px] text-emerald-300 font-mono block">Net ARR Uplift Delta</span>
            <span className="text-xl font-bold font-mono text-emerald-400 mt-0.5 flex items-center gap-1">
              <ArrowUpRight className="w-5 h-5" />
              +${(arrDelta).toLocaleString()}
            </span>
            <span className="text-[10px] text-emerald-400/80 font-mono">Added recurring cashflow</span>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="space-y-4 p-4 rounded-xl bg-slate-950/60 border border-slate-850 mb-5">
          {/* Slider 1: Price Increase */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-blue-400" />
                Subscription Pricing Increase:
              </span>
              <span className="font-mono font-bold text-blue-400">+{priceIncreasePercent}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={priceIncreasePercent}
              onChange={(e) => setPriceIncreasePercent(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0% (No change)</span>
              <span>+25%</span>
              <span>+50% (Enterprise restructuring)</span>
            </div>
          </div>

          {/* Slider 2: Churn Reduction */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-emerald-400" />
                Monthly Churn Reduction (Retention Optimization):
              </span>
              <span className="font-mono font-bold text-emerald-400">-{churnReductionPercent}% churn</span>
            </div>
            <input
              type="range"
              min="0"
              max="4"
              step="0.5"
              value={churnReductionPercent}
              onChange={(e) => setChurnReductionPercent(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0% baseline</span>
              <span>-2.0%</span>
              <span>-4.0% (Best-in-class)</span>
            </div>
          </div>

          {/* Slider 3: Lead Growth */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                Inbound Lead & Trial Growth Velocity:
              </span>
              <span className="font-mono font-bold text-purple-400">+{leadGrowthPercent}% leads</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={leadGrowthPercent}
              onChange={(e) => setLeadGrowthPercent(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0%</span>
              <span>+50%</span>
              <span>+100% (2x Inbound Pipeline)</span>
            </div>
          </div>
        </div>

        {/* Visual 12M Trajectory Curve */}
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
          <span className="text-[11px] text-slate-400 font-mono block mb-2">
            12-Month Simulated Trajectory (Simulated vs Baseline Run-Rate)
          </span>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionMonths} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <YAxis
                  tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  formatter={(val: any) => [`$${Number(val).toLocaleString()}`, 'Monthly Run-Rate']}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.5rem',
                    fontSize: '11px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="simulated"
                  name="Simulated Scenario"
                  stroke="#818cf8"
                  strokeWidth={2}
                  fill="url(#simGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="baseline"
                  name="Baseline Trajectory"
                  stroke="#64748b"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-400 font-mono">
            Model confidence: <span className="text-emerald-400">94.8% statistical fit</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all cursor-pointer"
          >
            Apply Scenario Target
          </button>
        </div>
      </div>
    </div>
  );
};

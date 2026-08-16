import React, { useState } from 'react';
import { CONVERSION_FUNNEL_DATA } from '../data/mockData';
import { FunnelStage } from '../types';
import { Filter, Users, ChevronRight, ArrowDown, Sparkles, CheckCircle2 } from 'lucide-react';

export const ConversionFunnel: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<FunnelStage>(CONVERSION_FUNNEL_DATA[0]);

  return (
    <div
      id="conversion-funnel-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Filter className="w-4 h-4 text-blue-400" />
            Customer Conversion Funnel & Velocity
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Step-by-step product-led acquisition progression from organic hits to Enterprise
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Overall Conversion: 3.84%</span>
        </div>
      </div>

      {/* Visual Multi-Stage Stepper Funnel */}
      <div className="space-y-3">
        {CONVERSION_FUNNEL_DATA.map((stage, idx) => {
          const isSelected = selectedStage.step === stage.step;
          const widthPercent = Math.max(16, (stage.visitors / CONVERSION_FUNNEL_DATA[0].visitors) * 100);

          return (
            <div
              key={stage.step}
              id={`funnel-stage-${stage.step}`}
              onClick={() => setSelectedStage(stage)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-slate-800/90 border-blue-500/60 shadow-lg shadow-blue-950/30'
                  : 'bg-slate-950/50 border-slate-800/70 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold">
                    {stage.step}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white flex items-center gap-2">
                      {stage.name}
                      {stage.step === 5 && (
                        <span className="text-[10px] bg-purple-500/20 text-purple-300 px-1.5 py-0.2 rounded border border-purple-500/30">
                          Highest LTV
                        </span>
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-400">{stage.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono justify-between md:justify-end">
                  <div className="text-right">
                    <span className="font-bold text-white">{stage.visitors.toLocaleString()}</span>
                    <span className="text-[10px] text-slate-500 ml-1">users</span>
                  </div>
                  <div className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-blue-300 font-semibold">
                    {stage.conversionRate}% step conv
                  </div>
                </div>
              </div>

              {/* Progress visual bar */}
              <div className="relative w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${widthPercent}%`,
                    backgroundColor:
                      stage.step === 1
                        ? '#3b82f6'
                        : stage.step === 2
                        ? '#60a5fa'
                        : stage.step === 3
                        ? '#34d399'
                        : stage.step === 4
                        ? '#10b981'
                        : '#a855f7',
                  }}
                />
              </div>

              {/* Stage micro-insights */}
              {stage.dropoffCount > 0 && (
                <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 font-mono">
                  <span className="text-rose-400/90 flex items-center gap-1">
                    <ArrowDown className="w-3 h-3" />
                    Dropoff: -{stage.dropoffCount.toLocaleString()} ({stage.dropoffRate}%)
                  </span>
                  <span>Avg Duration: {stage.avgDuration}</span>
                  <span className="text-slate-400">Pool Value: {stage.revenuePotential}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Stage Detail Inspector */}
      <div className="mt-4 p-4 rounded-xl bg-blue-950/20 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <strong className="text-white">Optimization Insight for {selectedStage.name}:</strong>
          </div>
          <p className="text-slate-300 mt-1">
            {selectedStage.step === 2
              ? 'Friction analysis indicates 42% drop-off during email verification. Recommend enabling 1-click Google & GitHub SSO.'
              : selectedStage.step === 3
              ? 'Adding pre-populated dashboard sandbox templates increases ingestion completion velocity by +23.8%.'
              : selectedStage.step === 4
              ? 'Self-serve checkout conversion is highest on Day 11 of 14-day trial after 2+ team invites.'
              : 'Enterprise sales motion conversion cycle average is 34 days with 98% retention.'}
          </p>
        </div>
      </div>
    </div>
  );
};

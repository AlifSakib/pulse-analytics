import React, { useState } from 'react';
import {
  SERVICES_HEALTH_DATA,
  SYSTEM_INCIDENTS,
} from '../data/mockData';
import { Server, Activity, ShieldCheck, CheckCircle, Clock, AlertCircle, RefreshCw } from 'lucide-react';

export const InfrastructureMonitor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'services' | 'incidents'>('services');

  return (
    <div
      id="infrastructure-monitor-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-amber-400" />
            Infrastructure Telemetry & Cluster Health
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Distributed multi-region microservices latency, SLA compliance, and incident telemetry
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('services')}
            id="infra-tab-services-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'services'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Active Services (5)
          </button>
          <button
            onClick={() => setActiveTab('incidents')}
            id="infra-tab-incidents-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'incidents'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Incident Audit Log
          </button>
        </div>
      </div>

      {activeTab === 'services' ? (
        <div className="space-y-4">
          {/* Latency benchmark summary gauges */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 font-mono block">p50 Latency (Median)</span>
              <span className="text-xl font-bold font-mono text-emerald-400">18ms</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Target: &lt;50ms</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 font-mono block">p95 Latency</span>
              <span className="text-xl font-bold font-mono text-blue-400">42ms</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Target: &lt;100ms</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 font-mono block">p99 Latency (Tail)</span>
              <span className="text-xl font-bold font-mono text-purple-400">88ms</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Target: &lt;200ms</span>
            </div>
          </div>

          {/* Microservices table */}
          <div className="space-y-2.5">
            {SERVICES_HEALTH_DATA.map((srv) => (
              <div
                key={srv.id}
                className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{srv.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {srv.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-mono">{srv.region}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono justify-between sm:justify-end">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Uptime</span>
                    <span className="text-emerald-400 font-semibold">{srv.uptimePercent}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">p95 / p99</span>
                    <span className="text-slate-200">{srv.p95}ms / {srv.p99}ms</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Throughput</span>
                    <span className="text-blue-400">{srv.requestsPerSec} req/s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {SYSTEM_INCIDENTS.map((inc) => (
            <div
              key={inc.id}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-white">{inc.title}</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 uppercase font-semibold">
                  {inc.status}
                </span>
              </div>
              <p className="text-slate-300">{inc.summary}</p>
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-850">
                <span>Affected: {inc.affectedService}</span>
                <span>Resolved in: {inc.duration} ({inc.timestamp})</span>
              </div>
            </div>
          ))}
          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 text-xs font-mono text-center">
            All 12 Cloud Edge Availability Zones Operating Normally
          </div>
        </div>
      )}
    </div>
  );
};

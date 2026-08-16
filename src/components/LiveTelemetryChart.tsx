import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  Line,
  CartesianGrid,
  ComposedChart,
} from 'recharts';
import { TelemetryPoint } from '../types';
import { BarChart3, TrendingUp, Cpu, Radio, Sparkles } from 'lucide-react';

interface LiveTelemetryChartProps {
  data: TelemetryPoint[];
  isStreaming: boolean;
  selectedMetricName?: string;
  onPointSelect?: (point: TelemetryPoint) => void;
}

type ChartMode = 'trajectory_bars' | 'revenue_users_area' | 'latency_telemetry';

export const LiveTelemetryChart: React.FC<LiveTelemetryChartProps> = ({
  data,
  isStreaming,
  onPointSelect,
}) => {
  const [mode, setMode] = useState<ChartMode>('trajectory_bars');
  const [activeHoverPoint, setActiveHoverPoint] = useState<TelemetryPoint | null>(null);

  // Custom High-Contrast Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const point: TelemetryPoint = payload[0].payload;
      return (
        <div className="rounded-xl bg-slate-900/95 border border-slate-700/80 p-3.5 shadow-2xl backdrop-blur-md min-w-[220px]">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <span className="font-bold text-xs text-white font-mono">{point.label} ({point.fullDate})</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
              Live Slice
            </span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-blue-500" />
                Revenue:
              </span>
              <span className="font-mono font-bold text-white">${point.revenue.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-emerald-400" />
                Active Users:
              </span>
              <span className="font-mono font-semibold text-slate-100">{point.activeUsers.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-purple-400" />
                Avg Duration:
              </span>
              <span className="font-mono text-slate-200">{Math.floor(point.sessionDurationSec / 60)}m {point.sessionDurationSec % 60}s</span>
            </div>

            <div className="flex items-center justify-between text-slate-400 pt-1.5 border-t border-slate-800 text-[11px]">
              <span>Conversion:</span>
              <span className="font-mono text-emerald-400 font-semibold">{point.conversionRate}%</span>
            </div>

            <div className="flex items-center justify-between text-slate-400 text-[11px]">
              <span>API Ingestion:</span>
              <span className="font-mono text-blue-300">{point.requestsPerSec} req/s • {point.latencyMs}ms</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      id="live-telemetry-trajectory-container"
      className="relative rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md transition-all"
    >
      {/* Header bar matching user screenshot */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xs lg:text-sm font-bold tracking-wider text-slate-400 uppercase">
              LIVE TRAFFIC & REVENUE TRAJECTORY
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time telemetry streaming • Ingesting continuous delta events
          </p>
        </div>

        {/* Controls & Live Indicator */}
        <div className="flex items-center gap-3">
          {/* Mode Switcher */}
          <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
            <button
              onClick={() => setMode('trajectory_bars')}
              id="chart-mode-bars-btn"
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                mode === 'trajectory_bars'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Trajectory Bars (Default)"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Bars</span>
            </button>
            <button
              onClick={() => setMode('revenue_users_area')}
              id="chart-mode-area-btn"
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                mode === 'revenue_users_area'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Revenue & Users Area"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Area Curve</span>
            </button>
            <button
              onClick={() => setMode('latency_telemetry')}
              id="chart-mode-latency-btn"
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                mode === 'latency_telemetry'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Latency & Telemetry"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Latency</span>
            </button>
          </div>

          {/* Live Stream Active Badge from screenshot */}
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <span
              className={`w-2.5 h-2.5 rounded-full bg-emerald-400 ${
                isStreaming ? 'animate-pulse' : 'opacity-60'
              }`}
            />
            <span className="tracking-wide">
              {isStreaming ? 'Live Stream Active' : 'Stream Paused'}
            </span>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-64 sm:h-72 lg:h-80">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'trajectory_bars' ? (
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              onClick={(e: any) => {
                if (e && e.activePayload && e.activePayload.length) {
                  onPointSelect?.(e.activePayload[0].payload);
                }
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(255, 255, 255, 0.04)"
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
                dy={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }}
                tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.08)' }} />
              {/* Primary Screenshot Blue Bar */}
              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
                animationDuration={600}
              />
            </BarChart>
          ) : mode === 'revenue_users_area' ? (
            <ComposedChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                dy={8}
              />
              <YAxis
                yAxisId="left"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#3b82f6', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#10b981', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickFormatter={(val) => `${(val / 1000).toFixed(1)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revenueGradient)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="activeUsers"
                name="Active Users"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 3, fill: '#10b981' }}
              />
            </ComposedChart>
          ) : (
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="latencyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                dy={8}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: '#f59e0b', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                tickFormatter={(val) => `${val}ms`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="latencyMs"
                name="Latency (ms)"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#latencyGrad)"
              />
              <Line
                type="monotone"
                dataKey="requestsPerSec"
                name="RPS"
                stroke="#06b6d4"
                strokeWidth={1.5}
                dot={false}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Trajectory Footnote Summary */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" />
            <strong className="text-slate-200">Trajectory Pace:</strong> +18.4% WoW
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
            <strong className="text-slate-200">Velocity:</strong> 892 events/sec
          </span>
        </div>
        <div className="text-slate-400 font-mono text-[11px]">
          Target Run-Rate: <span className="text-blue-400 font-bold">$1.01M ARR</span>
        </div>
      </div>
    </div>
  );
};

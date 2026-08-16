import React from 'react';
import {
  Activity,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Download,
  Moon,
  Sun,
  Radio,
  Zap,
  Bell,
  Sparkles,
} from 'lucide-react';
import { TimeRangePreset } from '../types';

interface NavbarProps {
  timeRange: TimeRangePreset;
  onTimeRangeChange: (range: TimeRangePreset) => void;
  isStreaming: boolean;
  onToggleStreaming: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  onOpenSearch: () => void;
  onOpenSimulator: () => void;
  onOpenExport: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  activeLivePingMs: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  timeRange,
  onTimeRangeChange,
  isStreaming,
  onToggleStreaming,
  onRefresh,
  isRefreshing,
  onOpenSearch,
  onOpenSimulator,
  onOpenExport,
  isDarkMode,
  onToggleDarkMode,
  activeLivePingMs,
}) => {
  const timePresets: { key: TimeRangePreset; label: string }[] = [
    { key: 'today', label: 'Today' },
    { key: '7d', label: '7D' },
    { key: '30d', label: '30D' },
    { key: '90d', label: '90D' },
    { key: 'qtd', label: 'QTD' },
    { key: 'ytd', label: 'YTD' },
  ];

  return (
    <header
      id="pulse-navbar"
      className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md px-4 lg:px-8 py-3 transition-colors"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Live status */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 shadow-sm shadow-blue-500/10">
              <Activity className="w-5 h-5 animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                  Pulse <span className="text-blue-400 font-semibold">Analytics</span>
                </h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/15 border border-blue-400/30 text-blue-300 font-medium">
                  v2.8-PRO
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Interactive telemetry & executive SaaS command center
              </p>
            </div>
          </div>

          {/* Live Ping Status Pill */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <span
              className={`w-2 h-2 rounded-full ${
                isStreaming ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className="font-mono text-[11px] text-slate-300">
              {isStreaming ? `${activeLivePingMs}ms` : 'Paused'}
            </span>
            <button
              onClick={onToggleStreaming}
              id="toggle-stream-btn"
              title={isStreaming ? 'Pause Real-Time Stream' : 'Resume Real-Time Stream'}
              className="text-[10px] uppercase font-semibold tracking-wider text-blue-400 hover:text-blue-300 ml-1 cursor-pointer"
            >
              {isStreaming ? 'Live' : 'Resume'}
            </button>
          </div>
        </div>

        {/* Center / Right controls */}
        <div className="flex flex-wrap items-center gap-2 justify-end w-full md:w-auto">
          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            id="quick-search-trigger"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all cursor-pointer shadow-inner"
            title="Search metrics, customers, and events (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline-block font-mono text-[10px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-slate-300">
              ⌘K
            </kbd>
          </button>

          {/* Time slicing tabs (Matching screenshot 7D, 30D, 90D style) */}
          <div
            id="time-range-group"
            className="flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium"
          >
            {timePresets.map((preset) => {
              const isActive = timeRange === preset.key;
              return (
                <button
                  key={preset.key}
                  id={`timerange-btn-${preset.key}`}
                  onClick={() => onTimeRangeChange(preset.key)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25 font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Refresh Action Button */}
          <button
            onClick={onRefresh}
            id="refresh-dashboard-btn"
            disabled={isRefreshing}
            className={`p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer ${
              isRefreshing ? 'animate-spin text-blue-400' : ''
            }`}
            title="Refresh Real-time Telemetry"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* What-If Growth Simulator */}
          <button
            onClick={onOpenSimulator}
            id="open-simulator-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-900/50 hover:text-indigo-200 hover:border-indigo-400/50 transition-all text-xs font-semibold cursor-pointer shadow-sm shadow-indigo-500/10"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden lg:inline">What-If</span> Simulator
          </button>

          {/* Export Report */}
          <button
            onClick={onOpenExport}
            id="open-export-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-medium cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleDarkMode}
            id="theme-toggle-btn"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 hover:border-slate-700 transition-all cursor-pointer"
            title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

import React, { useState, useEffect, useCallback } from 'react';
import { TimeRangePreset, LiveEvent, CustomerTransaction, TelemetryPoint } from './types';
import {
  generateTelemetryTrajectory,
  getKpisForRange,
  INITIAL_LIVE_EVENTS,
  INITIAL_TRANSACTIONS,
  generateRandomEvent,
  TIME_RANGE_LABELS,
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { ExecutiveKpiGrid } from './components/ExecutiveKpiGrid';
import { LiveTelemetryChart } from './components/LiveTelemetryChart';
import { RevenueBreakdownChart } from './components/RevenueBreakdownChart';
import { ConversionFunnel } from './components/ConversionFunnel';
import { RetentionCohortHeatmap } from './components/RetentionCohortHeatmap';
import { LiveEventStream } from './components/LiveEventStream';
import { GeoAndDeviceAnalytics } from './components/GeoAndDeviceAnalytics';
import { InfrastructureMonitor } from './components/InfrastructureMonitor';
import { CustomerTransactionsTable } from './components/CustomerTransactionsTable';
import { EventDrawer } from './components/EventDrawer';
import { CustomerDetailDrawer } from './components/CustomerDetailDrawer';
import { WhatIfScenarioModal } from './components/WhatIfScenarioModal';
import { ExportModal } from './components/ExportModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';

export default function App() {
  const [timeRange, setTimeRange] = useState<TimeRangePreset>('30d');
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [streamSpeed, setStreamSpeed] = useState<number>(1);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('pulse_dark_mode');
    return saved !== null ? saved === 'true' : true;
  });

  const [activeLivePingMs, setActiveLivePingMs] = useState<number>(32);
  const [telemetryData, setTelemetryData] = useState<TelemetryPoint[]>(() =>
    generateTelemetryTrajectory('30d')
  );
  const [kpis, setKpis] = useState(() => getKpisForRange('30d'));
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>(INITIAL_LIVE_EVENTS);
  const [transactions, setTransactions] = useState<CustomerTransaction[]>(INITIAL_TRANSACTIONS);

  // Modals and Drawers
  const [selectedEvent, setSelectedEvent] = useState<LiveEvent | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerTransaction | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Apply dark mode class to <html> root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('pulse_dark_mode', String(isDarkMode));
  }, [isDarkMode]);

  // Handle Time Range changes
  const handleTimeRangeChange = useCallback((range: TimeRangePreset) => {
    setTimeRange(range);
    setIsRefreshing(true);
    setTimeout(() => {
      setTelemetryData(generateTelemetryTrajectory(range));
      setKpis(getKpisForRange(range));
      setIsRefreshing(false);
    }, 250);
  }, []);

  // Refresh handler
  const handleManualRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setTelemetryData(generateTelemetryTrajectory(timeRange));
      setKpis(getKpisForRange(timeRange));
      setActiveLivePingMs(Math.floor(Math.random() * 15) + 24);
      setIsRefreshing(false);
    }, 400);
  }, [timeRange]);

  // Global Keyboard Shortcuts (Cmd+K for search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Simulated live event streaming interval
  useEffect(() => {
    if (!isStreaming) return;

    const intervalMs = Math.max(1200, 4500 / streamSpeed);

    const timer = setInterval(() => {
      const newEvt = generateRandomEvent();
      setLiveEvents((prev) => [newEvt, ...prev.slice(0, 39)]);
      setActiveLivePingMs(Math.floor(Math.random() * 12) + 26);

      // Nudge last telemetry point with incremental revenue
      if (newEvt.amount) {
        setTelemetryData((prev) => {
          if (prev.length === 0) return prev;
          const next = [...prev];
          const lastIdx = next.length - 1;
          next[lastIdx] = {
            ...next[lastIdx],
            revenue: next[lastIdx].revenue + Math.round(newEvt.amount! / 4),
            activeUsers: next[lastIdx].activeUsers + (newEvt.category === 'auth' ? 1 : 0),
          };
          return next;
        });
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isStreaming, streamSpeed]);

  const handleEmitManualEvent = () => {
    const newEvt = generateRandomEvent();
    setLiveEvents((prev) => [newEvt, ...prev.slice(0, 39)]);
  };

  const handleClearEvents = () => {
    setLiveEvents([]);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Application Navbar */}
      <Navbar
        timeRange={timeRange}
        onTimeRangeChange={handleTimeRangeChange}
        isStreaming={isStreaming}
        onToggleStreaming={() => setIsStreaming((prev) => !prev)}
        onRefresh={handleManualRefresh}
        isRefreshing={isRefreshing}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        activeLivePingMs={activeLivePingMs}
      />

      {/* Main Executive Telemetry Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 space-y-6">
        {/* Top Hero Banner matching screenshot typography */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-850">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl lg:text-2xl font-extrabold tracking-tight text-white">
                Pulse Analytics Live Command Center
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Interactive telemetry with dynamic time slicing • Horizon:{' '}
              <span className="font-semibold text-blue-400">{TIME_RANGE_LABELS[timeRange]}</span>
            </p>
          </div>

          {/* Quick status pill */}
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              SLA: <strong className="text-white">99.98%</strong>
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
              ARR Run-Rate: <strong className="text-emerald-400 font-bold">${((kpis.revenue.value * 12).toLocaleString())}</strong>
            </span>
          </div>
        </div>

        {/* 1. Executive KPI Summary Cards (Total Revenue, Active Users, Avg Session, Conversion Rate) */}
        <ExecutiveKpiGrid
          kpis={kpis}
          onSelectMetric={(id) => {
            handleScrollToSection('live-telemetry-trajectory-container');
          }}
        />

        {/* 2. Primary Showcase Chart: Live Traffic & Revenue Trajectory (Matching Screenshot) */}
        <LiveTelemetryChart
          data={telemetryData}
          isStreaming={isStreaming}
          onPointSelect={(pt) => {
            // point clicked
          }}
        />

        {/* 3. Mid-Level Analytics Grid: Revenue Breakdown Waterfall + Conversion Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueBreakdownChart />
          <ConversionFunnel />
        </div>

        {/* 4. Cohort Retention Matrix Heatmap (Full Width) */}
        <RetentionCohortHeatmap />

        {/* 5. Real-Time Event Stream + Geographic & Hardware Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LiveEventStream
            events={liveEvents}
            isStreaming={isStreaming}
            onToggleStreaming={() => setIsStreaming((prev) => !prev)}
            speed={streamSpeed}
            onSpeedChange={setStreamSpeed}
            onClearEvents={handleClearEvents}
            onEmitManualEvent={handleEmitManualEvent}
            onSelectEvent={setSelectedEvent}
          />
          <GeoAndDeviceAnalytics />
        </div>

        {/* 6. Infrastructure Telemetry & Cluster Health Monitor */}
        <InfrastructureMonitor />

        {/* 7. Customer Billings & Audit Ledger Table */}
        <CustomerTransactionsTable
          transactions={transactions}
          onSelectCustomer={setSelectedCustomer}
        />
      </main>

      {/* Global Footer */}
      <footer className="border-t border-slate-850 bg-slate-950 py-6 px-4 lg:px-8 mt-12 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">Pulse Analytics Engine</span>
            <span>• Enterprise SaaS Telemetry & Continuous Ingest</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>Telemetry Pipeline v2.8.4</span>
            <span className="text-emerald-400">All Systems Operational</span>
          </div>
        </div>
      </footer>

      {/* Slide-over Drawers and Modals */}
      <EventDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <CustomerDetailDrawer
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
      />

      <WhatIfScenarioModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        currentMrr={kpis.revenue.value}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        transactions={transactions}
        telemetryData={telemetryData}
        currentRange={timeRange}
      />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        transactions={transactions}
        events={liveEvents}
        onSelectCustomer={setSelectedCustomer}
        onSelectEvent={setSelectedEvent}
        onNavigateSection={handleScrollToSection}
      />
    </div>
  );
}

import React, { useState } from 'react';
import { RETENTION_COHORT_DATA } from '../data/mockData';
import { Grid, Eye, TrendingUp, HelpCircle } from 'lucide-react';

export const RetentionCohortHeatmap: React.FC = () => {
  const [viewType, setViewType] = useState<'percent' | 'users'>('percent');
  const [hoveredCell, setHoveredCell] = useState<{
    cohort: string;
    monthIndex: number;
    rate: number;
    users: number;
  } | null>(null);

  // Return appropriate background color opacity based on retention rate percentage
  const getCellColor = (rate: number) => {
    if (rate >= 90) return 'bg-emerald-500/80 text-white font-bold';
    if (rate >= 80) return 'bg-emerald-600/60 text-emerald-100 font-semibold';
    if (rate >= 70) return 'bg-blue-600/50 text-blue-100';
    if (rate >= 60) return 'bg-indigo-600/40 text-indigo-200';
    if (rate >= 50) return 'bg-amber-600/30 text-amber-200';
    return 'bg-rose-600/30 text-rose-200';
  };

  const columns = ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'];

  return (
    <div
      id="retention-cohort-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Grid className="w-4 h-4 text-emerald-400" />
            Cohort Retention Matrix Heatmap
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Longitudinal customer lifecycle retention rates over 8 consecutive months
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
            <button
              onClick={() => setViewType('percent')}
              id="cohort-view-percent-btn"
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                viewType === 'percent'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Retention %
            </button>
            <button
              onClick={() => setViewType('users')}
              id="cohort-view-users-btn"
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                viewType === 'users'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Active Users
            </button>
          </div>
        </div>
      </div>

      {/* Cohort Heatmap Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2.5 px-3 font-semibold text-slate-300 min-w-[100px]">Cohort</th>
              <th className="py-2.5 px-3 font-semibold text-slate-300 min-w-[80px]">Workspaces</th>
              {columns.map((col) => (
                <th key={col} className="py-2.5 px-2 font-semibold text-center min-w-[54px]">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {RETENTION_COHORT_DATA.map((row) => (
              <tr key={row.cohort} className="hover:bg-slate-800/40 transition-colors">
                <td className="py-2.5 px-3 font-bold text-slate-200 whitespace-nowrap">
                  {row.cohortLabel}
                </td>
                <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">
                  {row.users.toLocaleString()}
                </td>

                {columns.map((_, mIdx) => {
                  const rate = row.retention[mIdx];
                  const hasData = rate !== undefined;

                  if (!hasData) {
                    return (
                      <td key={mIdx} className="py-2.5 px-2 text-center text-slate-800">
                        -
                      </td>
                    );
                  }

                  const activeUserCount = Math.round((row.users * rate) / 100);

                  return (
                    <td key={mIdx} className="p-1 text-center">
                      <div
                        onMouseEnter={() =>
                          setHoveredCell({
                            cohort: row.cohortLabel,
                            monthIndex: mIdx,
                            rate,
                            users: activeUserCount,
                          })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`py-1.5 px-1 rounded transition-all cursor-pointer ${getCellColor(
                          rate
                        )} hover:ring-2 hover:ring-white/40`}
                      >
                        {viewType === 'percent' ? `${rate}%` : activeUserCount.toLocaleString()}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cohort Heatmap Legend & Tooltip detail bar */}
      <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1 text-slate-400">
          <span className="text-[11px] mr-2">Retention Heat:</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/80 text-white font-bold text-[10px]">90%+</span>
          <span className="px-2 py-0.5 rounded bg-emerald-600/60 text-emerald-100 text-[10px]">80%+</span>
          <span className="px-2 py-0.5 rounded bg-blue-600/50 text-blue-100 text-[10px]">70%+</span>
          <span className="px-2 py-0.5 rounded bg-indigo-600/40 text-indigo-200 text-[10px]">60%+</span>
          <span className="px-2 py-0.5 rounded bg-amber-600/30 text-amber-200 text-[10px]">&lt;60%</span>
        </div>

        {hoveredCell ? (
          <div className="font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded-lg">
            {hoveredCell.cohort} Month {hoveredCell.monthIndex}: <strong>{hoveredCell.rate}%</strong> ({hoveredCell.users.toLocaleString()} active)
          </div>
        ) : (
          <div className="text-slate-500 font-mono text-[11px]">
            Average Month-6 Retention: <strong className="text-emerald-400">67.2%</strong> (Top 5% SaaS Benchmark)
          </div>
        )}
      </div>
    </div>
  );
};

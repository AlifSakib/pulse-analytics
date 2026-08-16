import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from 'recharts';
import {
  GEO_DISTRIBUTION_DATA,
  DEVICE_DATA,
  BROWSER_DATA,
} from '../data/mockData';
import { Globe2, Laptop, Smartphone, Tablet, Chrome, Compass, Flame } from 'lucide-react';

export const GeoAndDeviceAnalytics: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'regions' | 'devices'>('regions');

  return (
    <div
      id="geo-device-analytics-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-blue-400" />
            Global Reach & Client Environment
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Geographic revenue distribution, localized conversion rates, and client hardware splits
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
          <button
            onClick={() => setSelectedTab('regions')}
            id="geo-tab-regions-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              selectedTab === 'regions'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Regional Markets
          </button>
          <button
            onClick={() => setSelectedTab('devices')}
            id="geo-tab-devices-btn"
            className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              selectedTab === 'devices'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Devices & Platforms
          </button>
        </div>
      </div>

      {selectedTab === 'regions' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {GEO_DISTRIBUTION_DATA.map((geo) => (
              <div
                key={geo.code}
                className="p-3 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{geo.flag}</span>
                    <div>
                      <span className="font-bold text-xs text-white">{geo.country}</span>
                      <span className="text-[10px] text-slate-400 block font-mono">
                        {geo.users.toLocaleString()} active users
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <span className="text-xs font-bold text-emerald-400">
                      ${geo.mrr.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      {geo.conversionRate}% conv
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="relative w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500"
                    style={{ width: `${geo.sharePercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs flex items-center justify-between font-mono text-slate-400">
            <span>Primary Traffic Zone: <strong className="text-blue-400">North America (60.2%)</strong></span>
            <span>Fastest Growing: <strong className="text-emerald-400">EMEA (+28.4% MoM)</strong></span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Device Donut */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
            <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-2">
              <Laptop className="w-3.5 h-3.5 text-blue-400" />
              Device Distribution
            </h4>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEVICE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="percentage"
                  >
                    {DEVICE_DATA.map((entry, index) => (
                      <Cell key={`dev-${index}`} fill={entry.color} stroke="#0f172a" />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, 'Share']}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.5rem',
                      fontSize: '12px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1 mt-2">
              {DEVICE_DATA.map((d) => (
                <div key={d.device} className="flex justify-between text-[11px] text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    {d.device}
                  </span>
                  <span className="font-mono font-bold">{d.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Browser / Engine Distribution */}
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
            <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-2">
              <Chrome className="w-3.5 h-3.5 text-emerald-400" />
              Browser & Runtime Engine
            </h4>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={BROWSER_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="percentage"
                  >
                    {BROWSER_DATA.map((entry, index) => (
                      <Cell key={`brw-${index}`} fill={entry.color} stroke="#0f172a" />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => [`${val}%`, 'Usage']}
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.5rem',
                      fontSize: '12px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1 mt-2">
              {BROWSER_DATA.map((b) => (
                <div key={b.browser} className="flex justify-between text-[11px] text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color }} />
                    {b.browser}
                  </span>
                  <span className="font-mono font-bold">{b.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

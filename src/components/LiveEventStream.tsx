import React, { useState } from 'react';
import { LiveEvent, EventCategory } from '../types';
import {
  Radio,
  Play,
  Pause,
  Zap,
  CreditCard,
  KeyRound,
  Webhook,
  AlertTriangle,
  Cpu,
  Trash2,
  Plus,
  ExternalLink,
  Sliders,
} from 'lucide-react';

interface LiveEventStreamProps {
  events: LiveEvent[];
  isStreaming: boolean;
  onToggleStreaming: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  onClearEvents: () => void;
  onEmitManualEvent: () => void;
  onSelectEvent: (event: LiveEvent) => void;
}

export const LiveEventStream: React.FC<LiveEventStreamProps> = ({
  events,
  isStreaming,
  onToggleStreaming,
  speed,
  onSpeedChange,
  onClearEvents,
  onEmitManualEvent,
  onSelectEvent,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('all');

  const categories: { key: EventCategory; label: string; icon: any }[] = [
    { key: 'all', label: 'All Events', icon: Radio },
    { key: 'billing', label: 'Billing ($)', icon: CreditCard },
    { key: 'auth', label: 'Auth & Access', icon: KeyRound },
    { key: 'webhook', label: 'Webhooks', icon: Webhook },
    { key: 'error', label: 'Errors', icon: AlertTriangle },
    { key: 'infra', label: 'Telemetry', icon: Cpu },
  ];

  const filteredEvents = events.filter((evt) => {
    if (selectedCategory === 'all') return true;
    return evt.category === selectedCategory;
  });

  const getEventIcon = (type: LiveEvent['type'], category: LiveEvent['category']) => {
    switch (category) {
      case 'billing':
        return <CreditCard className="w-4 h-4 text-emerald-400" />;
      case 'auth':
        return <KeyRound className="w-4 h-4 text-blue-400" />;
      case 'webhook':
        return <Webhook className="w-4 h-4 text-purple-400" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case 'infra':
        return <Cpu className="w-4 h-4 text-amber-400" />;
      default:
        return <Zap className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <div
      id="live-event-stream-container"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md flex flex-col h-[520px]"
    >
      {/* Header & Stream Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                    isStreaming ? 'bg-emerald-400 opacity-75' : 'bg-slate-600'
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    isStreaming ? 'bg-emerald-500' : 'bg-slate-500'
                  }`}
                />
              </span>
              Real-Time SaaS Event Stream
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
              {filteredEvents.length} events
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Simulated WebSocket pipeline emitting real-time subscriptions, upgrades, and webhooks
          </p>
        </div>

        {/* Speed and Pause controls */}
        <div className="flex items-center gap-2">
          {/* Speed Buttons */}
          <div className="flex items-center p-0.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
            {[1, 2, 5].map((s) => (
              <button
                key={s}
                onClick={() => onSpeedChange(s)}
                id={`speed-btn-${s}x`}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-all cursor-pointer ${
                  speed === s ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          {/* Pause / Play */}
          <button
            onClick={onToggleStreaming}
            id="stream-pause-play-btn"
            className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              isStreaming
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-400 hover:bg-amber-500/25'
                : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
            }`}
            title={isStreaming ? 'Pause stream' : 'Resume stream'}
          >
            {isStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          {/* Emit Manual Event */}
          <button
            onClick={onEmitManualEvent}
            id="emit-manual-event-btn"
            className="p-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-300 hover:bg-blue-600/30 transition-all cursor-pointer"
            title="Inject Mock Event Payload"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>

          {/* Clear Feed */}
          <button
            onClick={onClearEvents}
            id="clear-event-feed-btn"
            className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
            title="Clear Stream History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-1.5 py-3 overflow-x-auto border-b border-slate-800/80">
        {categories.map(({ key, label, icon: Icon }) => {
          const isActive = selectedCategory === key;
          return (
            <button
              key={key}
              id={`filter-category-${key}`}
              onClick={() => setSelectedCategory(key)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Event Items List */}
      <div className="flex-1 overflow-y-auto space-y-2 py-3 pr-1">
        {filteredEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs py-8">
            <Radio className="w-8 h-8 text-slate-700 mb-2 animate-pulse" />
            <p>No active events for this category filter.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="text-blue-400 hover:underline mt-1"
            >
              Reset to All Events
            </button>
          </div>
        ) : (
          filteredEvents.map((evt) => (
            <div
              key={evt.id}
              id={`event-item-${evt.id}`}
              onClick={() => onSelectEvent(evt)}
              className="group p-3 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-blue-500/40 hover:bg-slate-800/40 transition-all cursor-pointer flex items-start justify-between gap-3 text-xs"
            >
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-slate-700 transition-colors mt-0.5">
                  {getEventIcon(evt.type, evt.category)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white group-hover:text-blue-300 transition-colors">
                      {evt.title}
                    </span>
                    {evt.amount && (
                      <span className="font-mono font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                        +${evt.amount.toLocaleString()}
                      </span>
                    )}
                    {evt.plan && (
                      <span className="font-mono text-[10px] text-blue-300 bg-blue-500/10 px-1.5 py-0.2 rounded border border-blue-500/20">
                        {evt.plan}
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5 line-clamp-1">{evt.description}</p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-1">
                    <span>{evt.customerName}</span>
                    <span>•</span>
                    <span>{evt.timestamp}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-slate-500 group-hover:text-slate-300 font-mono text-[10px] pt-1">
                <span>Inspect</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>Channel: wss://stream.pulse.telemetry/v2</span>
        <span className="text-emerald-400 font-semibold">100% Ingestion Fidelity</span>
      </div>
    </div>
  );
};

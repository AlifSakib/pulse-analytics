import React, { useState } from 'react';
import { LiveEvent } from '../types';
import {
  X,
  Copy,
  Check,
  Code,
  Terminal,
  Clock,
  ShieldCheck,
  Send,
  ExternalLink,
} from 'lucide-react';

interface EventDrawerProps {
  event: LiveEvent | null;
  onClose: () => void;
}

export const EventDrawer: React.FC<EventDrawerProps> = ({ event, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [retryTriggered, setRetryTriggered] = useState(false);

  if (!event) return null;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(event.rawPayload, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateRetry = () => {
    setRetryTriggered(true);
    setTimeout(() => setRetryTriggered(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="event-detail-drawer"
        className="w-full max-w-lg bg-slate-900 border-l border-slate-800 h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Event Telemetry Inspector</h3>
                <p className="text-xs font-mono text-slate-400">{event.id}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Event Overview Card */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{event.title}</span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-semibold ${
                  event.status === 'success'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : event.status === 'warning'
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                }`}
              >
                {event.status}
              </span>
            </div>
            <p className="text-xs text-slate-300">{event.description}</p>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850 text-xs font-mono">
              <div>
                <span className="text-slate-500 text-[10px] block">Customer:</span>
                <span className="text-slate-200">{event.customerName}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Timestamp:</span>
                <span className="text-slate-200">{event.timestamp}</span>
              </div>
              {event.amount && (
                <div>
                  <span className="text-slate-500 text-[10px] block">Transaction Value:</span>
                  <span className="text-emerald-400 font-bold">${event.amount.toLocaleString()}</span>
                </div>
              )}
              {event.plan && (
                <div>
                  <span className="text-slate-500 text-[10px] block">Plan Tier:</span>
                  <span className="text-blue-400">{event.plan}</span>
                </div>
              )}
            </div>
          </div>

          {/* Raw JSON Payload */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                Raw JSON WebSocket Ingest
              </span>
              <button
                onClick={handleCopyJson}
                className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300/90 overflow-x-auto max-h-72 leading-relaxed">
              {JSON.stringify(event.rawPayload, null, 2)}
            </pre>
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={handleSimulateRetry}
            disabled={retryTriggered}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold w-full transition-all cursor-pointer shadow-md shadow-blue-600/20"
          >
            {retryTriggered ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Re-emitted via Kafka Pipeline</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Re-play Event Hook</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  Search,
  X,
  TrendingUp,
  DollarSign,
  Users,
  Server,
  Grid,
  Filter,
  ArrowRight,
} from 'lucide-react';
import { CustomerTransaction, LiveEvent } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: CustomerTransaction[];
  events: LiveEvent[];
  onSelectCustomer: (tx: CustomerTransaction) => void;
  onSelectEvent: (evt: LiveEvent) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  transactions,
  events,
  onSelectCustomer,
  onSelectEvent,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle handled in App
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredCustomers = transactions.filter(
    (t) =>
      t.customerName.toLowerCase().includes(query.toLowerCase()) ||
      t.company.toLowerCase().includes(query.toLowerCase()) ||
      t.email.toLowerCase().includes(query.toLowerCase()) ||
      t.invoiceId.toLowerCase().includes(query.toLowerCase())
  );

  const filteredEvents = events.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.customerName.toLowerCase().includes(query.toLowerCase()) ||
      e.description.toLowerCase().includes(query.toLowerCase())
  );

  const quickNav = [
    { name: 'Live Traffic & Revenue Trajectory', id: 'live-telemetry-trajectory-container', icon: TrendingUp },
    { name: 'Revenue & MRR Dynamics Waterfall', id: 'revenue-breakdown-card', icon: DollarSign },
    { name: 'Customer Conversion Funnel', id: 'conversion-funnel-card', icon: Filter },
    { name: 'Cohort Retention Matrix Heatmap', id: 'retention-cohort-card', icon: Grid },
    { name: 'Infrastructure & Service Health', id: 'infrastructure-monitor-card', icon: Server },
    { name: 'Customer Transactions Ledger', id: 'customer-transactions-card', icon: Users },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-20 p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        id="global-search-modal-palette"
        className="w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Search input bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800 bg-slate-950">
          <Search className="w-4 h-4 text-blue-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a metric, customer, invoice (INV-2026), or event..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <kbd className="text-[10px] font-mono bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">
            ESC
          </kbd>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs">
          {/* Quick Jump Sections */}
          {!query && (
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase px-2 tracking-wider">
                Dashboard Modules
              </span>
              <div className="space-y-1 mt-1.5">
                {quickNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigateSection(item.id);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-blue-400" />
                        <span>{item.name}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Matched Customers */}
          {filteredCustomers.length > 0 && (
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase px-2 tracking-wider">
                Customers & Invoices ({filteredCustomers.length})
              </span>
              <div className="space-y-1 mt-1.5">
                {filteredCustomers.slice(0, 4).map((tx) => (
                  <div
                    key={tx.id}
                    onClick={() => {
                      onSelectCustomer(tx);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-slate-800 text-slate-300 flex items-center justify-center font-bold text-[10px]">
                        {tx.customerName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{tx.customerName} ({tx.company})</p>
                        <p className="text-[10px] text-slate-500 font-mono">{tx.invoiceId} • {tx.plan} Plan</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">${tx.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Events */}
          {filteredEvents.length > 0 && (
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase px-2 tracking-wider">
                Real-Time Events ({filteredEvents.length})
              </span>
              <div className="space-y-1 mt-1.5">
                {filteredEvents.slice(0, 3).map((evt) => (
                  <div
                    key={evt.id}
                    onClick={() => {
                      onSelectEvent(evt);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-semibold text-white">{evt.title}</p>
                      <p className="text-[10px] text-slate-500">{evt.customerName} • {evt.timeAgo}</p>
                    </div>
                    {evt.amount && (
                      <span className="font-mono text-emerald-400 font-bold">+${evt.amount}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && filteredCustomers.length === 0 && filteredEvents.length === 0 && (
            <div className="py-8 text-center text-slate-500 font-mono">
              No matching records for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

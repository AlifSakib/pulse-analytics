import React from 'react';
import { CustomerTransaction } from '../types';
import { X, ShieldCheck, Mail, Building, Globe, CreditCard, Activity, CheckCircle2 } from 'lucide-react';

interface CustomerDetailDrawerProps {
  customer: CustomerTransaction | null;
  onClose: () => void;
}

export const CustomerDetailDrawer: React.FC<CustomerDetailDrawerProps> = ({
  customer,
  onClose,
}) => {
  if (!customer) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="customer-detail-drawer"
        className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400 text-lg">
                {customer.customerName.charAt(0)}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{customer.customerName}</h3>
                <p className="text-xs text-slate-400">{customer.company}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Lifetime Value (LTV)</span>
              <span className="text-lg font-bold font-mono text-emerald-400 mt-0.5 block">
                ${customer.ltv.toLocaleString()}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Workspace Health</span>
              <span className="text-lg font-bold font-mono text-blue-400 mt-0.5 block">
                {customer.healthScore}/100
              </span>
            </div>
          </div>

          {/* Account Profile info */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">
              Account Metadata
            </h4>
            <div className="space-y-2 text-slate-300">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Mail className="w-3.5 h-3.5" /> Email:
                </span>
                <span className="font-mono">{customer.email}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Building className="w-3.5 h-3.5" /> Organization:
                </span>
                <span>{customer.company}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Globe className="w-3.5 h-3.5" /> Location:
                </span>
                <span>{customer.country}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <CreditCard className="w-3.5 h-3.5" /> Current Plan:
                </span>
                <span className="font-mono text-blue-400 font-bold">
                  {customer.plan} ({customer.billingInterval})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Activity className="w-3.5 h-3.5" /> Latest Invoice:
                </span>
                <span className="font-mono">{customer.invoiceId} (${customer.amount})</span>
              </div>
            </div>
          </div>

          {/* Recent Ingestion Stats */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase">Usage Quota</span>
            <div className="flex justify-between text-slate-300">
              <span>Telemetry Ingestion:</span>
              <span className="text-emerald-400">4.2M / 10M events</span>
            </div>
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full w-[42%]" />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Close Customer Profile
          </button>
        </div>
      </div>
    </div>
  );
};

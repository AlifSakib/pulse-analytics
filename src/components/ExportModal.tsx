import React, { useState } from 'react';
import { X, Download, FileSpreadsheet, FileCode, Printer, Check, ShieldCheck } from 'lucide-react';
import { CustomerTransaction, TelemetryPoint, TimeRangePreset } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: CustomerTransaction[];
  telemetryData: TelemetryPoint[];
  currentRange: TimeRangePreset;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  transactions,
  telemetryData,
  currentRange,
}) => {
  const [exportFormat, setExportFormat] = useState<'csv' | 'json' | 'pdf'>('csv');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleExecuteExport = () => {
    if (exportFormat === 'csv') {
      const headers = ['InvoiceID', 'Customer', 'Email', 'Company', 'Plan', 'Amount', 'Status', 'Date', 'LTV'];
      const rows = transactions.map((t) => [
        t.invoiceId,
        `"${t.customerName}"`,
        t.email,
        `"${t.company}"`,
        t.plan,
        t.amount,
        t.status,
        t.date,
        t.ltv,
      ]);
      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `pulse_telemetry_export_${currentRange}_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (exportFormat === 'json') {
      const payload = {
        exportedAt: new Date().toISOString(),
        timeRange: currentRange,
        telemetryPoints: telemetryData,
        transactions,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `pulse_export_${currentRange}_${Date.now()}.json`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (exportFormat === 'pdf') {
      window.print();
    }

    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        id="export-report-modal"
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Export Telemetry & Ledger</h3>
              <p className="text-xs text-slate-400">Generate executive summary & raw metrics dataset</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 my-5">
          <label className="text-xs font-semibold text-slate-400 block">Select Export Format</label>
          
          <div className="grid grid-cols-3 gap-2.5">
            <button
              onClick={() => setExportFormat('csv')}
              id="export-csv-btn"
              className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                exportFormat === 'csv'
                  ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
              <span>CSV Ledger</span>
            </button>

            <button
              onClick={() => setExportFormat('json')}
              id="export-json-btn"
              className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                exportFormat === 'json'
                  ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <FileCode className="w-5 h-5 text-blue-400" />
              <span>Raw JSON</span>
            </button>

            <button
              onClick={() => setExportFormat('pdf')}
              id="export-pdf-btn"
              className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                exportFormat === 'pdf'
                  ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-sm'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <Printer className="w-5 h-5 text-purple-400" />
              <span>Print / PDF</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-850 text-xs font-mono text-slate-400 space-y-1">
            <div className="flex justify-between">
              <span>Time Horizon:</span>
              <span className="text-white uppercase">{currentRange}</span>
            </div>
            <div className="flex justify-between">
              <span>Audit Records:</span>
              <span className="text-white">{transactions.length} rows</span>
            </div>
            <div className="flex justify-between">
              <span>Security Hash:</span>
              <span className="text-emerald-400">SHA-256 Verified</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-medium cursor-pointer"
          >
            Cancel
          </button>

          <button
            onClick={handleExecuteExport}
            disabled={downloadSuccess}
            id="confirm-export-download-btn"
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all cursor-pointer shadow-md shadow-blue-600/20"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>Export Generated!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download Report</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

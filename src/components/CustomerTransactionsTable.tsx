import React, { useState, useMemo } from 'react';
import { CustomerTransaction } from '../types';
import {
  Receipt,
  Search,
  Filter,
  ArrowUpDown,
  CheckCircle,
  Clock,
  AlertCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

interface CustomerTransactionsTableProps {
  transactions: CustomerTransaction[];
  onSelectCustomer?: (tx: CustomerTransaction) => void;
}

export const CustomerTransactionsTable: React.FC<CustomerTransactionsTableProps> = ({
  transactions,
  onSelectCustomer,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [planFilter, setPlanFilter] = useState<string>('ALL');
  const [sortField, setSortField] = useState<'amount' | 'date' | 'healthScore'>('amount');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredData = useMemo(() => {
    return transactions
      .filter((tx) => {
        const matchesSearch =
          tx.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tx.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tx.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tx.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'ALL' || tx.status.toUpperCase() === statusFilter;
        const matchesPlan = planFilter === 'ALL' || tx.plan.toUpperCase() === planFilter;

        return matchesSearch && matchesStatus && matchesPlan;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (sortOrder === 'asc') {
          return valA > valB ? 1 : -1;
        }
        return valA < valB ? 1 : -1;
      });
  }, [transactions, searchTerm, statusFilter, planFilter, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const toggleSort = (field: 'amount' | 'date' | 'healthScore') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const getStatusBadge = (status: CustomerTransaction['status']) => {
    switch (status) {
      case 'Paid':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="w-3 h-3" />
            Paid
          </span>
        );
      case 'Trial':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Clock className="w-3 h-3" />
            Trial
          </span>
        );
      case 'Failed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertCircle className="w-3 h-3" />
            Failed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-500/10 text-slate-400">
            {status}
          </span>
        );
    }
  };

  return (
    <div
      id="customer-transactions-card"
      className="rounded-2xl bg-slate-900/90 border border-slate-800/90 p-5 lg:p-6 shadow-md"
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-blue-400" />
            Customer Billings & Transaction Records
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Audit-ready ledger with customer lifetime values, invoices, and health ratings
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="tx-search-input"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Filter customer, invoice..."
              className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 w-48 sm:w-56"
            />
          </div>

          {/* Status filter */}
          <select
            id="tx-status-filter"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Statuses</option>
            <option value="PAID">Paid</option>
            <option value="TRIAL">Trial</option>
            <option value="FAILED">Failed</option>
          </select>

          {/* Plan filter */}
          <select
            id="tx-plan-filter"
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-2.5 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 focus:outline-none focus:border-blue-500"
          >
            <option value="ALL">All Plans</option>
            <option value="ENTERPRISE">Enterprise</option>
            <option value="TEAM">Team</option>
            <option value="PRO">Pro</option>
            <option value="STARTER">Starter</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 font-mono">
              <th className="py-3 px-3 font-semibold text-slate-300">Customer / Company</th>
              <th className="py-3 px-3 font-semibold text-slate-300">Invoice ID</th>
              <th className="py-3 px-3 font-semibold text-slate-300">Plan</th>
              <th
                onClick={() => toggleSort('amount')}
                className="py-3 px-3 font-semibold text-slate-300 cursor-pointer hover:text-white"
              >
                <div className="flex items-center gap-1">
                  <span>Amount</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>
              <th className="py-3 px-3 font-semibold text-slate-300">Status</th>
              <th
                onClick={() => toggleSort('healthScore')}
                className="py-3 px-3 font-semibold text-slate-300 cursor-pointer hover:text-white"
              >
                <div className="flex items-center gap-1">
                  <span>Health</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-500" />
                </div>
              </th>
              <th className="py-3 px-3 font-semibold text-slate-300 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-850">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500 text-xs font-mono">
                  No transaction records matched your search parameters.
                </td>
              </tr>
            ) : (
              paginatedData.map((tx) => (
                <tr
                  key={tx.id}
                  id={`tx-row-${tx.id}`}
                  className="hover:bg-slate-800/40 transition-colors group"
                >
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300 text-xs">
                        {tx.customerName.charAt(0)}
                      </div>
                      <div>
                        <span className="font-bold text-white block group-hover:text-blue-400 transition-colors">
                          {tx.customerName}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">{tx.company}</span>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-3 font-mono text-slate-300">
                    <span>{tx.invoiceId}</span>
                    <span className="text-[10px] text-slate-500 block">{tx.date}</span>
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded ${
                        tx.plan === 'Enterprise'
                          ? 'bg-purple-500/15 text-purple-300 border border-purple-500/20'
                          : tx.plan === 'Team'
                          ? 'bg-blue-500/15 text-blue-300 border border-blue-500/20'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {tx.plan} ({tx.billingInterval})
                    </span>
                  </td>

                  <td className="py-3 px-3 font-mono font-bold text-white">
                    ${tx.amount.toLocaleString()}
                    <span className="text-[10px] font-normal text-slate-400 block">
                      LTV: ${tx.ltv.toLocaleString()}
                    </span>
                  </td>

                  <td className="py-3 px-3">{getStatusBadge(tx.status)}</td>

                  <td className="py-3 px-3 font-mono">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-xs font-bold ${
                          tx.healthScore >= 90
                            ? 'text-emerald-400'
                            : tx.healthScore >= 75
                            ? 'text-blue-400'
                            : 'text-amber-400'
                        }`}
                      >
                        {tx.healthScore}/100
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => onSelectCustomer?.(tx)}
                      id={`inspect-tx-${tx.id}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Inspect Customer Details"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination & Summary */}
      <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
        <div>
          Showing {Math.min(filteredData.length, (currentPage - 1) * itemsPerPage + 1)} -{' '}
          {Math.min(filteredData.length, currentPage * itemsPerPage)} of {filteredData.length} records
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded bg-slate-950 border border-slate-800 disabled:opacity-40 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-3 py-1">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded bg-slate-950 border border-slate-800 disabled:opacity-40 hover:text-white cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

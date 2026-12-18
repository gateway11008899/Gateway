import React, { useState } from 'react';
import { Transaction } from '../types';
import { Search, Filter, ShieldCheck, CheckCircle2, Clock, AlertTriangle, FileText, X, ChevronRight } from 'lucide-react';

interface TransactionsViewProps {
  transactions: Transaction[];
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.orderReference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.senderEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || tx.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Transaction History & Bridge Logs</h2>
          <p className="text-xs text-slate-500 mt-0.5">Verified payment notifications processed by NUMBRD Payment Bridge</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {['ALL', 'PAID', 'UNMATCHED', 'MANUAL_REVIEW'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search by order ID (e.g. NUM-1042), transaction ID, or sender email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
        />
      </div>

      {/* Transactions List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">No matching transactions found</p>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search filters or simulate a new payment.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredTransactions.map(tx => (
              <div 
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="p-4 sm:p-5 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`p-2.5 rounded-xl mt-0.5 ${
                    tx.status === 'PAID' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400'
                  }`}>
                    {tx.status === 'PAID' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">{tx.orderReference}</span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{tx.transactionId}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {tx.senderEmail} · <span className="font-mono">{new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-sm font-bold text-slate-900 dark:text-white tabular-nums block">
                      ₹{(tx.amountPaise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                    <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full mt-1 inline-block ${
                      tx.status === 'PAID' 
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' 
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleUp">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase">Transaction Details</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{selectedTx.orderReference}</h3>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Key Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs">
                <div>
                  <span className="text-slate-500 block">Amount (Paise-safe)</span>
                  <span className="font-bold text-slate-900 dark:text-white text-base mt-0.5 block tabular-nums">
                    ₹{(selectedTx.amountPaise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Transaction ID</span>
                  <span className="font-mono text-slate-900 dark:text-white font-medium mt-0.5 block truncate">
                    {selectedTx.transactionId}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Verification Status</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5 block">
                    {selectedTx.verificationStatus}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Sender Email</span>
                  <span className="font-mono text-slate-900 dark:text-white mt-0.5 block truncate">
                    {selectedTx.senderEmail}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Signature (Ed25519)</span>
                  <span className="font-mono text-slate-600 dark:text-slate-400 mt-0.5 block truncate">
                    {selectedTx.signature}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Nonce Replay Prot.</span>
                  <span className="font-mono text-slate-600 dark:text-slate-400 mt-0.5 block truncate">
                    {selectedTx.nonce}
                  </span>
                </div>
              </div>

              {/* Website Response JSON */}
              {selectedTx.websiteResponse && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Website API Response</h4>
                  <div className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto">
                    <pre>{JSON.stringify(selectedTx.websiteResponse, null, 2)}</pre>
                  </div>
                </div>
              )}

              {/* Timeline Execution Log */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">Audit & Execution Timeline</h4>
                <div className="space-y-3 relative before:absolute before:inset-y-0 before:left-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
                  {selectedTx.logs.map((log, index) => (
                    <div key={index} className="flex items-start gap-4 relative pl-8">
                      <div className="absolute left-1.5 top-1 w-3 h-3 rounded-full bg-slate-900 dark:bg-white ring-4 ring-white dark:ring-slate-900" />
                      <div>
                        <span className="text-xs font-mono text-slate-400">{log.time}</span>
                        <p className="text-xs font-medium text-slate-800 dark:text-slate-200 mt-0.5">{log.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedTx(null)}
                className="px-5 py-2.5 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold rounded-xl"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

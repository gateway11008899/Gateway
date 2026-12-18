import React from 'react';
import { Transaction, Order, GmailConfig, WebsiteConfig } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  ArrowRight, 
  Mail, 
  Globe, 
  RefreshCw, 
  Terminal, 
  Check, 
  ExternalLink 
} from 'lucide-react';

interface DashboardOverviewProps {
  transactions: Transaction[];
  orders: Order[];
  gmailConfig: GmailConfig;
  websiteConfig: WebsiteConfig;
  isOnline: boolean;
  onSync: () => void;
  setActiveTab: (tab: string) => void;
  onSimulatePayment: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  transactions,
  orders,
  gmailConfig,
  websiteConfig,
  isOnline,
  onSync,
  setActiveTab,
  onSimulatePayment
}) => {
  const verifiedCount = transactions.filter(t => t.status === 'PAID').length;
  const pendingOrdersCount = orders.filter(o => o.status === 'PENDING').length;
  const unmatchedCount = transactions.filter(t => t.status === 'UNMATCHED' || t.status === 'MANUAL_REVIEW').length;
  const queuedCount = transactions.filter(t => t.isOfflineQueued).length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Disclaimer Banner */}
      <div className="bg-slate-900 text-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-white/10 rounded-xl mt-0.5">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">Private Payment Notification Bridge</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              This app verifies payment notifications received by your authorized Gmail account and securely signals your NUMBRD website. It never holds, transfers, or initiates funds.
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('testbench')}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-xl transition-colors whitespace-nowrap self-end sm:self-center flex items-center gap-1.5"
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>Open Test Bench</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveTab('transactions')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Verified Paid</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
              {verifiedCount}
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              View all <ArrowRight className="w-3 h-3" />
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Successfully synced to NUMBRD website</p>
        </div>

        <div 
          onClick={() => setActiveTab('dashboard')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Orders</span>
            <div className="p-2 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-xl">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
              {pendingOrdersCount}
            </span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
              Awaiting payment
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Active orders on NUMBRD store</p>
        </div>

        <div 
          onClick={() => setActiveTab('transactions')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Unmatched / Review</span>
            <div className="p-2 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 rounded-xl">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
              {unmatchedCount}
            </span>
            <span className="text-xs text-rose-600 dark:text-rose-400 font-medium">
              Requires attention
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Notifications with no exact order match</p>
        </div>

        <div 
          onClick={() => setActiveTab('transactions')}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Offline Queued</span>
            <div className="p-2 bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 rounded-xl">
              <RefreshCw className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white tabular-nums">
              {queuedCount}
            </span>
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
              {isOnline ? 'Auto-syncing' : 'Paused offline'}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Stored locally for retry</p>
        </div>
      </div>

      {/* Connection & Status Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gmail Connection Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Gmail Integration</h3>
                  <p className="text-xs text-slate-500">Official OAuth 2.0 API</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${
                gmailConfig.isConnected 
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800' 
                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${gmailConfig.isConnected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                {gmailConfig.isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            <div className="space-y-3 py-3 border-y border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Authorized Account:</span>
                <span className="font-medium text-slate-900 dark:text-white font-mono">{gmailConfig.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Last Successful Sync:</span>
                <span className="font-medium text-slate-900 dark:text-white tabular-nums">{gmailConfig.lastSyncTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Polling Interval:</span>
                <span className="font-medium text-slate-900 dark:text-white">{gmailConfig.syncIntervalMinutes} minutes</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
            <button
              onClick={onSync}
              className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Gmail Now</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-xl transition-colors"
            >
              Settings
            </button>
          </div>
        </div>

        {/* Website Connection Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">NUMBRD Website API</h3>
                  <p className="text-xs text-slate-500">Secure Signed Requests</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Signed & Active
              </span>
            </div>

            <div className="space-y-3 py-3 border-y border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Endpoint:</span>
                <span className="font-medium text-slate-900 dark:text-white font-mono truncate max-w-[180px]" title={websiteConfig.apiUrl}>
                  {websiteConfig.apiUrl}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Device Keystore Key:</span>
                <span className="font-medium text-emerald-600 dark:text-emerald-400 font-mono">Ed25519 Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Last Ping Verified:</span>
                <span className="font-medium text-slate-900 dark:text-white tabular-nums">{websiteConfig.lastPingTime}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-3">
            <button
              onClick={() => setActiveTab('website')}
              className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <span>Configure Website API</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick Simulator Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/10 text-white rounded-xl">
                  <Terminal className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Live Test Simulation</h3>
                  <p className="text-xs text-slate-300">Test Payment Notifications</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-400/20 text-amber-300 border border-amber-400/30">
                Safe Mode
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Simulate incoming email notifications from UPI banks or gateways to test automatic order matching, signature generation, and website status updates without affecting live orders.
            </p>
          </div>

          <button
            onClick={onSimulatePayment}
            className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <span>Simulate Incoming Payment Email</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Pending NUMBRD Orders & Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Orders on Store */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active NUMBRD Orders (Pending)</h3>
            <span className="text-xs text-slate-500 font-medium">{pendingOrdersCount} orders awaiting payment</span>
          </div>

          <div className="space-y-3">
            {orders.filter(o => o.status === 'PENDING').map(order => (
              <div key={order.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">{order.id}</span>
                    <span className="text-xs text-slate-500">·</span>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{order.customerName}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{order.items[0]}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-900 dark:text-white tabular-nums block">
                    ₹{(order.expectedAmountPaise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 mt-1 inline-block">
                    PENDING
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Verified Transactions</h3>
            <button 
              onClick={() => setActiveTab('transactions')}
              className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {transactions.map(tx => (
              <div key={tx.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">{tx.orderReference}</span>
                    <span className="text-xs text-slate-500">·</span>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{tx.transactionId}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{tx.senderEmail}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-slate-900 dark:text-white tabular-nums block">
                    ₹{(tx.amountPaise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 mt-1 inline-block">
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

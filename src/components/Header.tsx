import React from 'react';
import { ShieldCheck, RefreshCw, Smartphone, Wifi, WifiOff } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isGmailConnected: boolean;
  isOnline: boolean;
  onSync: () => void;
  isSyncing: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isGmailConnected,
  isOnline,
  onSync,
  isSyncing
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-9 h-9 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-lg shadow-sm">
              N
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white block leading-none">
                NUMBRD
              </span>
              <span className="text-[10px] font-medium tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-0.5 block">
                Payment Bridge
              </span>
            </div>
          </div>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'dashboard' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'transactions' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Transactions
            </button>
            <button
              onClick={() => setActiveTab('rules')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'rules' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Email Rules
            </button>
            <button
              onClick={() => setActiveTab('website')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'website' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Website API
            </button>
            <button
              onClick={() => setActiveTab('testbench')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'testbench' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Test Bench
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className={`transition-colors whitespace-nowrap shrink-0 py-2 ${
                activeTab === 'docs' ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white' : 'hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Docs & Guide
            </button>
          </nav>

          {/* Zone 3: Status Indicators & Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Status pills / indicators */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
              <span className={`w-2 h-2 rounded-full ${isGmailConnected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="font-medium">{isGmailConnected ? 'Gmail Connected' : 'Gmail Disconnected'}</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-rose-500" />
                  <span className="font-medium text-rose-600 dark:text-rose-400">Offline Queue</span>
                </>
              )}
            </div>

            <button
              onClick={onSync}
              disabled={isSyncing}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white rounded-xl transition-all shadow-sm flex items-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary nav row */}
        <div className="flex lg:hidden overflow-x-auto gap-2 py-2 border-t border-slate-100 dark:border-slate-800 scrollbar-none">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'transactions', label: 'Transactions' },
            { id: 'rules', label: 'Rules' },
            { id: 'website', label: 'Website API' },
            { id: 'testbench', label: 'Test Bench' },
            { id: 'docs', label: 'Docs' },
            { id: 'settings', label: 'Settings' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { GmailConfig } from '../types';
import { INITIAL_GMAIL_CONFIG } from '../mockData';
import { Mail, RefreshCw, Lock, ShieldCheck, Power, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [config, setConfig] = useState<GmailConfig>(INITIAL_GMAIL_CONFIG);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleToggleConnect = () => {
    setConfig({
      ...config,
      isConnected: !config.isConnected
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-2xl mx-auto">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Bridge Settings & Gmail Authorization</h2>
        <p className="text-xs text-slate-500 mt-0.5">Manage your authorized Gmail account, polling intervals, and secure settings</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Gmail Account Status & Toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white dark:bg-slate-800 rounded-xl shadow-sm text-slate-900 dark:text-white">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-500 block">Connection Status</span>
              <span className={`text-xs font-semibold ${config.isConnected ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                {config.isConnected ? '● Connected via OAuth 2.0' : '○ Disconnected'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleConnect}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all shadow-sm ${
              config.isConnected 
                ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200 dark:border-rose-800' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {config.isConnected ? 'Disconnect Gmail' : 'Connect Gmail'}
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Editable Gmail Address</label>
            <input
              type="email"
              required
              value={config.email}
              onChange={(e) => setConfig({ ...config, email: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
              placeholder="e.g. yourname@gmail.com"
            />
            <p className="text-[11px] text-slate-500 mt-1">Enter the exact Gmail inbox where your bank/UPI payment notification emails are received.</p>
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Gmail Polling Interval (Minutes)</label>
            <select
              value={config.syncIntervalMinutes}
              onChange={(e) => setConfig({ ...config, syncIntervalMinutes: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
            >
              <option value={1}>Every 1 minute</option>
              <option value={2}>Every 2 minutes</option>
              <option value={5}>Every 5 minutes (Recommended)</option>
              <option value={10}>Every 10 minutes</option>
              <option value={15}>Every 15 minutes</option>
            </select>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold">
              <Lock className="w-4 h-4 text-amber-500" />
              <span>Privacy & Security Compliance</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              The app processes only payment-related notification emails matching your configured rules. It never uploads your entire Gmail inbox, stores passwords, or handles customer financial funds.
            </p>
          </div>

          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Gmail and bridge settings saved successfully!</span>
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white text-white font-semibold rounded-xl shadow-sm"
            >
              Save Gmail Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

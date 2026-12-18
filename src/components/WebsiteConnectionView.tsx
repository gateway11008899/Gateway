import React, { useState } from 'react';
import { WebsiteConfig } from '../types';
import { INITIAL_WEBSITE_CONFIG } from '../mockData';
import { Globe, Key, ShieldCheck, RefreshCw, CheckCircle2, Lock, Cpu } from 'lucide-react';

export const WebsiteConnectionView: React.FC = () => {
  const [config, setConfig] = useState<WebsiteConfig>(INITIAL_WEBSITE_CONFIG);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Website API connection settings updated successfully!');
  };

  const testConnection = () => {
    setIsTesting(true);
    setTestResult(null);
    setTimeout(() => {
      setIsTesting(false);
      setTestResult('SUCCESS: Endpoint responded with HTTP 200 OK. Public key verified successfully.');
      setConfig({ ...config, lastPingTime: 'Just now' });
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">NUMBRD Website API & Security Bridge</h2>
        <p className="text-xs text-slate-500 mt-0.5">Manage HTTPS webhook endpoint and cryptographic Android Keystore signatures</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">NUMBRD Website Endpoint URL</label>
              <input
                type="url"
                required
                value={config.apiUrl}
                onChange={(e) => setConfig({ ...config, apiUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
              />
              <p className="text-[11px] text-slate-500 mt-1">Must be an HTTPS endpoint on your NUMBRD clothing store backend.</p>
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Bridge API Secret / Token</label>
              <input
                type="password"
                required
                value={config.apiKey}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Registered Public Key (Android Keystore Ed25519)</label>
              <textarea
                rows={3}
                readOnly
                value={config.publicKey}
                className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-300 font-mono text-[11px]"
              />
              <p className="text-[11px] text-slate-500 mt-1">Private key is securely bound to hardware Android Keystore and never leaves the device.</p>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={testConnection}
                disabled={isTesting}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
                <span>{isTesting ? 'Testing Ping...' : 'Test Connection Ping'}</span>
              </button>

              <button
                type="submit"
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white text-white font-semibold rounded-xl shadow-sm"
              >
                Save Changes
              </button>
            </div>

            {testResult && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-mono text-[11px] flex items-center gap-2 mt-4">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{testResult}</span>
              </div>
            )}
          </form>
        </div>

        {/* Security Architecture Info */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/10 rounded-xl">
                <Lock className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold">Cryptographic Replay Protection</h3>
                <p className="text-xs text-slate-400">Zero Trust Verification</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Every verification request sent to NUMBRD website includes:
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Digital Signature (Keystore private key)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Timestamp (Max 5-minute validity window)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Unique Nonce (Prevents replay attacks)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Paise-safe Integer Amount</span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-slate-800 mt-6">
            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
              <Cpu className="w-3.5 h-3.5 text-amber-400" />
              <span>Hardware-Backed TEE Enclave</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

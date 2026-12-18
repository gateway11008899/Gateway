import React, { useState } from 'react';
import { EmailRule } from '../types';
import { INITIAL_RULES } from '../mockData';
import { Shield, Plus, Trash2, CheckCircle2, ToggleLeft, ToggleRight } from 'lucide-react';

export const RulesView: React.FC = () => {
  const [rules, setRules] = useState<EmailRule[]>(INITIAL_RULES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRule, setNewRule] = useState<Partial<EmailRule>>({
    name: '',
    senderEmail: '',
    senderDomain: '',
    subjectKeyword: 'UPI',
    currency: 'INR',
    extractPattern: 'UPI',
    enabled: true
  });

  const toggleRule = (id: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const deleteRule = (id: string) => {
    setRules(rules.filter(r => r.id !== id));
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRule.name || !newRule.senderDomain) return;
    const rule: EmailRule = {
      id: `rule_${Date.now()}`,
      name: newRule.name,
      senderEmail: newRule.senderEmail || '',
      senderDomain: newRule.senderDomain,
      subjectKeyword: newRule.subjectKeyword || 'UPI',
      currency: newRule.currency || 'INR',
      extractPattern: newRule.extractPattern || 'UPI',
      enabled: true
    };
    setRules([...rules, rule]);
    setShowAddModal(false);
    setNewRule({ name: '', senderEmail: '', senderDomain: '', subjectKeyword: 'UPI', currency: 'INR', extractPattern: 'UPI', enabled: true });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Payment Email Rules & Filters</h2>
          <p className="text-xs text-slate-500 mt-0.5">Configure precise Gmail sender domains and keywords to avoid processing unrelated emails</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-2 whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Rule</span>
        </button>
      </div>

      {/* Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rules.map(rule => (
          <div key={rule.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{rule.name}</h3>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">{rule.extractPattern} Parser</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleRule(rule.id)}
                  className="text-slate-900 dark:text-white transition-colors"
                >
                  {rule.enabled ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      Disabled
                    </span>
                  )}
                </button>
              </div>

              <div className="space-y-2 py-3 border-y border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Sender Domain:</span>
                  <span className="font-mono font-medium text-slate-900 dark:text-white">{rule.senderDomain}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sender Email:</span>
                  <span className="font-mono text-slate-600 dark:text-slate-400">{rule.senderEmail || 'Any matching domain'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Subject Keyword:</span>
                  <span className="font-medium text-slate-900 dark:text-white">"{rule.subjectKeyword}"</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Currency Filter:</span>
                  <span className="font-medium text-slate-900 dark:text-white">{rule.currency}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => deleteRule(rule.id)}
                className="text-xs text-rose-600 hover:text-rose-700 font-medium flex items-center gap-1 p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Rule</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Rule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-scaleUp">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Add Payment Detection Rule</h3>
            <form onSubmit={handleAddRule} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HDFC Bank UPI Alerts"
                  value={newRule.name}
                  onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Sender Domain (Required)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. hdfcbank.com"
                  value={newRule.senderDomain}
                  onChange={(e) => setNewRule({ ...newRule, senderDomain: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Exact Sender Email (Optional)</label>
                <input
                  type="email"
                  placeholder="e.g. alerts@hdfcbank.com"
                  value={newRule.senderEmail}
                  onChange={(e) => setNewRule({ ...newRule, senderEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Subject Keyword Filter</label>
                <input
                  type="text"
                  placeholder="e.g. Successful or Debited"
                  value={newRule.subjectKeyword}
                  onChange={(e) => setNewRule({ ...newRule, subjectKeyword: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Currency</label>
                  <select
                    value={newRule.currency}
                    onChange={(e) => setNewRule({ ...newRule, currency: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Parser Type</label>
                  <select
                    value={newRule.extractPattern}
                    onChange={(e) => setNewRule({ ...newRule, extractPattern: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="UPI">UPI Notification</option>
                    <option value="BANK_SMS">Bank SMS Notification</option>
                    <option value="GENERIC_GATEWAY">Payment Gateway</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white text-white font-semibold rounded-xl shadow-sm"
                >
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Header } from './components/Header';
import { DashboardOverview } from './components/DashboardOverview';
import { TransactionsView } from './components/TransactionsView';
import { RulesView } from './components/RulesView';
import { WebsiteConnectionView } from './components/WebsiteConnectionView';
import { TestModeView } from './components/TestModeView';
import { DocumentationView } from './components/DocumentationView';
import { SettingsView } from './components/SettingsView';
import { INITIAL_ORDERS, INITIAL_TRANSACTIONS, INITIAL_GMAIL_CONFIG, INITIAL_WEBSITE_CONFIG } from './mockData';
import { Transaction, Order } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [gmailConfig, setGmailConfig] = useState(INITIAL_GMAIL_CONFIG);
  const [websiteConfig, setWebsiteConfig] = useState(INITIAL_WEBSITE_CONFIG);
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Today';
      setGmailConfig({ ...gmailConfig, lastSyncTime: nowStr });
      
      // If there are pending orders, let's simulate detecting one if not already paid
      const pendingOrder = orders.find(o => o.status === 'PENDING');
      if (pendingOrder && Math.random() > 0.5) {
        // Automatically match and verify
        const newTx: Transaction = {
          id: `tx_${Date.now()}`,
          gmailMessageId: `msg_${Math.random().toString(36).substring(7)}`,
          transactionId: `UPI/${Math.floor(100000000 + Math.random() * 900000000)}`,
          orderReference: pendingOrder.id,
          amountPaise: pendingOrder.expectedAmountPaise,
          currency: pendingOrder.currency,
          senderEmail: 'alerts@axisbank.com',
          senderDomain: 'axisbank.com',
          subject: `Alert: Rs. ${(pendingOrder.expectedAmountPaise / 100).toFixed(2)} credited via UPI`,
          timestamp: new Date().toISOString(),
          status: 'PAID',
          verificationStatus: 'VERIFIED',
          websiteResponse: {
            success: true,
            order_status: 'PAID',
            message: 'Order verified successfully'
          },
          signature: `sig_ed25519_${Math.random().toString(36).substring(7)}`,
          nonce: `nonce_${Math.floor(Math.random() * 1000000)}`,
          logs: [
            { time: new Date().toLocaleTimeString(), message: 'Gmail inbox synced via official API' },
            { time: new Date().toLocaleTimeString(), message: `Payment notification detected for ${pendingOrder.id}` },
            { time: new Date().toLocaleTimeString(), message: `Order matching confirmed: exact amount ₹${(pendingOrder.expectedAmountPaise / 100).toFixed(2)}` },
            { time: new Date().toLocaleTimeString(), message: 'Secure verification request signed and accepted by NUMBRD website' },
            { time: new Date().toLocaleTimeString(), message: `Order ${pendingOrder.id} marked PAID` }
          ]
        };

        setTransactions([newTx, ...transactions]);
        setOrders(orders.map(o => o.id === pendingOrder.id ? { ...o, status: 'PAID' } : o));
      }
    }, 1500);
  };

  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions([newTx, ...transactions]);
    if (newTx.status === 'PAID') {
      setOrders(orders.map(o => o.id === newTx.orderReference ? { ...o, status: 'PAID' } : o));
    }
  };

  const handleSimulateQuickPayment = () => {
    setActiveTab('testbench');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-slate-900 selection:text-white dark:selection:bg-white dark:selection:text-slate-900">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isGmailConnected={gmailConfig.isConnected}
        isOnline={isOnline}
        onSync={handleSync}
        isSyncing={isSyncing}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            transactions={transactions}
            orders={orders}
            gmailConfig={gmailConfig}
            websiteConfig={websiteConfig}
            isOnline={isOnline}
            onSync={handleSync}
            setActiveTab={setActiveTab}
            onSimulatePayment={handleSimulateQuickPayment}
          />
        )}
        {activeTab === 'transactions' && <TransactionsView transactions={transactions} />}
        {activeTab === 'rules' && <RulesView />}
        {activeTab === 'website' && <WebsiteConnectionView />}
        {activeTab === 'testbench' && <TestModeView orders={orders} onAddTransaction={handleAddTransaction} />}
        {activeTab === 'docs' && <DocumentationView />}
        {activeTab === 'settings' && <SettingsView />}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            NUMBRD Payment Bridge · Single-Owner Verification System (₹0 Infrastructure Cost)
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab('docs')} className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Backend Guide
            </button>
            <button onClick={() => setActiveTab('website')} className="hover:text-slate-900 dark:hover:text-white transition-colors">
              API Security
            </button>
            <button onClick={() => setIsOnline(!isOnline)} className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {isOnline ? 'Simulate Offline Mode' : 'Simulate Online Mode'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

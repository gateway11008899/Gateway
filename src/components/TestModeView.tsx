import React, { useState } from 'react';
import { Transaction, Order } from '../types';
import { Terminal, Send, CheckCircle2, AlertTriangle, ShieldAlert, RefreshCw } from 'lucide-react';

interface TestModeViewProps {
  orders: Order[];
  onAddTransaction: (tx: Transaction) => void;
}

export const TestModeView: React.FC<TestModeViewProps> = ({ orders, onAddTransaction }) => {
  const [selectedOrder, setSelectedOrder] = useState<string>('NUM-1042');
  const [testAmount, setTestAmount] = useState<number>(79900);
  const [testScenario, setTestScenario] = useState<'SUCCESS' | 'WRONG_AMOUNT' | 'UNKNOWN_ORDER' | 'DUPLICATE' | 'OFFLINE'>('SUCCESS');
  const [simOutput, setSimOutput] = useState<string | null>(null);

  const runSimulation = () => {
    const order = orders.find(o => o.id === selectedOrder);
    const amountPaise = testScenario === 'WRONG_AMOUNT' ? 50000 : (order ? order.expectedAmountPaise : 79900);
    const orderRef = testScenario === 'UNKNOWN_ORDER' ? 'NUM-9999' : selectedOrder;
    const isDuplicate = testScenario === 'DUPLICATE';
    const isOffline = testScenario === 'OFFLINE';

    const txId = `UPI/TEST${Math.floor(100000 + Math.random() * 900000)}`;
    const msgId = `msg_test_${Date.now()}`;
    const timestamp = new Date().toISOString();

    let status: any = 'PAID';
    let verificationStatus: any = 'VERIFIED';
    let responseObj: any = { success: true, order_status: 'PAID' };

    if (testScenario === 'WRONG_AMOUNT') {
      status = 'MANUAL_REVIEW';
      verificationStatus = 'AMOUNT_MISMATCH';
      responseObj = { success: false, error: 'Amount mismatch with order expected amount' };
    } else if (testScenario === 'UNKNOWN_ORDER') {
      status = 'UNMATCHED';
      verificationStatus = 'UNVERIFIED';
      responseObj = { success: false, error: 'Order reference not found on NUMBRD website' };
    } else if (testScenario === 'DUPLICATE') {
      status = 'PAID';
      verificationStatus = 'DUPLICATE';
      responseObj = { success: false, error: 'Transaction already processed (Idempotency check)' };
    } else if (testScenario === 'OFFLINE') {
      status = 'PENDING';
      verificationStatus = 'QUEUED';
      responseObj = { success: true, queued: true };
    }

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      gmailMessageId: msgId,
      transactionId: txId,
      orderReference: orderRef,
      amountPaise,
      currency: 'INR',
      senderEmail: 'alerts@axisbank.com',
      senderDomain: 'axisbank.com',
      subject: `Alert: Rs. ${(amountPaise / 100).toFixed(2)} debited for UPI Ref ${txId}`,
      timestamp,
      status,
      verificationStatus,
      websiteResponse: responseObj,
      signature: `sig_test_ed25519_${Math.random().toString(36).substring(7)}`,
      nonce: `nonce_${Math.floor(Math.random() * 1000000)}`,
      isOfflineQueued: isOffline,
      logs: [
        { time: new Date().toLocaleTimeString(), message: 'Simulated payment notification email received' },
        { time: new Date().toLocaleTimeString(), message: `Extracted amount: ₹${(amountPaise / 100).toFixed(2)} (Ref: ${orderRef})` },
        { time: new Date().toLocaleTimeString(), message: `Order matching result: ${verificationStatus}` },
        { time: new Date().toLocaleTimeString(), message: isOffline ? 'Device offline — stored in local offline queue' : 'Secure signature generated & sent to website API' },
        { time: new Date().toLocaleTimeString(), message: `Result status: ${status}` }
      ]
    };

    onAddTransaction(newTx);
    setSimOutput(JSON.stringify(newTx, null, 2));
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Test Bench & Email Simulator</h2>
        <p className="text-xs text-slate-500 mt-0.5">Test payment detection rules, duplicate protection, and offline queueing safely</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simulator Form */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 text-xs">
          <div>
            <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Target NUMBRD Order</label>
            <select
              value={selectedOrder}
              onChange={(e) => setSelectedOrder(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-mono"
            >
              {orders.map(o => (
                <option key={o.id} value={o.id}>
                  {o.id} - {o.customerName} (₹{(o.expectedAmountPaise / 100).toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Simulation Scenario</label>
            <select
              value={testScenario}
              onChange={(e) => setTestScenario(e.target.value as any)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium"
            >
              <option value="SUCCESS">1. Correct Payment (Exact Amount & Ref Match → PAID)</option>
              <option value="WRONG_AMOUNT">2. Wrong Amount (Triggers Amount Mismatch → MANUAL REVIEW)</option>
              <option value="UNKNOWN_ORDER">3. Unknown Order ID (Triggers Unmatched Review)</option>
              <option value="DUPLICATE">4. Duplicate Transaction (Triggers Idempotency Rejection)</option>
              <option value="OFFLINE">5. Temporary Offline Mode (Queues Locally)</option>
            </select>
          </div>

          <div className="pt-4">
            <button
              onClick={runSimulation}
              className="w-full py-3 bg-slate-950 hover:bg-slate-900 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 text-white font-semibold rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <Terminal className="w-4 h-4" />
              <span>Simulate Incoming Email Notification</span>
            </button>
          </div>
        </div>

        {/* Simulation Result Output */}
        <div className="bg-slate-950 text-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between font-mono text-xs">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <span className="text-amber-400 font-semibold uppercase tracking-wider">Simulation Output Log</span>
              <span className="text-slate-500 text-[10px]">JSON Trace</span>
            </div>

            {simOutput ? (
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-emerald-400 max-h-[320px] scrollbar-none">
                {simOutput}
              </pre>
            ) : (
              <div className="py-16 text-center text-slate-500">
                <p>Run a simulation scenario on the left to inspect the extracted transaction metadata, digital signature, and website response payload.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500">
            NUMBRD Test Bench · Isolated sandbox environment
          </div>
        </div>
      </div>
    </div>
  );
};

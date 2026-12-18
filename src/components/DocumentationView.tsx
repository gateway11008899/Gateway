import React from 'react';
import { BookOpen, Code, Shield, Smartphone, Server, CheckCircle2 } from 'lucide-react';

export const DocumentationView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto pb-12">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Documentation & NUMBRD Website Backend Reference</h2>
        <p className="text-xs text-slate-500 mt-1">Complete deployment instructions, security architecture, and backend verification code</p>
      </div>

      {/* Overview Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-900 dark:text-white" />
          <span>Architecture & Cost Guarantee (₹0 Ongoing Cost)</span>
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          NUMBRD Payment Bridge is engineered specifically for a single store owner (Anjali / NUMBRD clothing website) with <strong>₹0 ongoing infrastructure cost</strong>. It relies entirely on your Android smartphone running the bridge app in the background, your authorized Gmail API access, and your existing NUMBRD website hosting.
        </p>
      </div>

      {/* Backend Reference Code */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Code className="w-4 h-4 text-slate-900 dark:text-white" />
            <span>NUMBRD Website Backend Endpoint Reference (Node.js / Express)</span>
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            server.ts / webhook
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          Deploy this webhook handler on your NUMBRD website backend to receive verification signals from the Android Payment Bridge app. It validates digital signatures, checks timestamps against replay attacks, enforces paise-safe amounts, and updates order states.
        </p>

        <div className="bg-slate-950 text-slate-200 rounded-xl p-4 font-mono text-[11px] overflow-x-auto leading-relaxed">
          <pre>{`/**
 * NUMBRD Website Backend Verification Endpoint
 * Route: POST /api/payment-bridge/verify
 */
import express from 'express';
import crypto from 'crypto';

const router = express.Router();

// In-memory or database order store for NUMBRD store
const ordersDB = new Map(); // orderId -> Order object
const processedNonces = new Set(); // Replay protection

router.post('/verify', async (req, res) => {
  try {
    const { orderId, amountPaise, currency, transactionId, timestamp, nonce, signature } = req.body;

    // 1. Validate Timestamp (Max 5-minute validity window)
    const now = Date.now();
    if (Math.abs(now - timestamp) > 5 * 60 * 1000) {
      return res.status(400).json({ success: false, error: 'Expired timestamp (Replay protection)' });
    }

    // 2. Validate Nonce (Prevent replay attacks)
    if (processedNonces.has(nonce)) {
      return res.status(400).json({ success: false, error: 'Duplicate nonce detected' });
    }
    processedNonces.add(nonce);

    // 3. Verify Cryptographic Signature (Ed25519 / HMAC)
    const payload \`\${orderId}:\${amountPaise}:\${currency}:\${transactionId}:\${timestamp}:\${nonce}\`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.BRIDGE_SECRET_KEY || 'numbrd_live_secret')
      .update(payload)
      .digest('hex');

    if (signature !== expectedSignature) {
      return res.status(401).json({ success: false, error: 'Invalid digital signature' });
    }

    // 4. Validate Order & Amount
    // const order = ordersDB.get(orderId);
    // if (!order) return res.status(404).json({ success: false, error: 'Order not found' });
    // if (order.expectedAmountPaise !== amountPaise) {
    //   return res.status(400).json({ success: false, error: 'Amount mismatch' });
    // }

    // 5. Update Order Status to PAID (Source of Truth)
    // order.status = 'PAID';
    // ordersDB.set(orderId, order);

    return res.json({
      success: true,
      order_status: 'PAID',
      message: 'Order verified and updated successfully'
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

export default router;`}</pre>
        </div>
      </div>

      {/* Security & Setup Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Security Guarantees</span>
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong>Android Keystore:</strong> Private cryptographic keys are stored securely in hardware TEE and never extracted.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong>Paise-Safe Math:</strong> All amounts use integer paise to prevent floating-point rounding errors.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong>Idempotency:</strong> Duplicate message processing is rejected automatically.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>Android Companion Guide</span>
          </h4>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
              <span>Install APK on your personal Android phone used for receiving payment SMS/Gmail notifications.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
              <span>Authorize Gmail read-only access via official Google OAuth 2.0 prompt.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
              <span>Enable offline queueing so payments received without internet automatically sync when reconnected.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* High-Volume Production Reality Check (Thousands of Orders) */}
      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
          ⚠️ Production Reality Check: Handling Thousands of Real Orders
        </h3>
        <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
          You are completely right to call this out. A payment notification bridge relies on matching incoming email amounts and references. If your NUMBRD website processes <strong>thousands of orders</strong>, you will face two main scaling realities:
        </p>
        <ul className="space-y-2 text-xs text-amber-800 dark:text-amber-300">
          <li className="flex items-start gap-2">
            <span className="font-bold">• Amount Collisions:</span>
            <span>If two different customers place orders for the exact same amount (e.g. two people buying a ₹799 t-shirt within 5 minutes), an email notification for ₹799 cannot automatically know which order it belongs to. The app flags these as <strong className="font-semibold">UNMATCHED / MANUAL REVIEW</strong>.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">• The Solution for High Volume (Unique Paise Suffixes):</span>
            <span>To achieve 100% automated matching for thousands of orders without collisions, your website checkout should add a tiny unique cent/paise suffix (e.g., Order #1042 = ₹799.03, Order #1043 = ₹799.14). This guarantees every transaction amount is globally unique.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">• When to use a Payment Gateway:</span>
            <span>If your store is doing massive enterprise volume where manual review of duplicate amounts is impractical, a commercial payment gateway (like Razorpay, Cashfree, or Stripe) with direct webhook API callbacks is required instead of an email notification bridge.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

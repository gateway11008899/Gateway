import { Order, Transaction, EmailRule, WebsiteConfig, GmailConfig } from './types';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'NUM-1042',
    customerName: 'Aarav Sharma',
    expectedAmountPaise: 79900, // ₹799.00
    currency: 'INR',
    status: 'PENDING',
    createdAt: '2026-12-18T10:00:00Z',
    items: ['NUMBRD Heavyweight Oversized Tee (Black, L)']
  },
  {
    id: 'NUM-1043',
    customerName: 'Priya Patel',
    expectedAmountPaise: 149900, // ₹1,499.00
    currency: 'INR',
    status: 'PENDING',
    createdAt: '2026-12-18T10:05:00Z',
    items: ['NUMBRD Acid Wash Cargo Pants (Olive, 32)']
  },
  {
    id: 'NUM-1044',
    customerName: 'Rohan Verma',
    expectedAmountPaise: 249900, // ₹2,499.00
    currency: 'INR',
    status: 'PAID',
    createdAt: '2026-12-18T09:30:00Z',
    items: ['NUMBRD Minimalist Zip Hoodie (Charcoal, M)']
  },
  {
    id: 'NUM-1045',
    customerName: 'Sneha Gupta',
    expectedAmountPaise: 69900, // ₹699.00
    currency: 'INR',
    status: 'PENDING',
    createdAt: '2026-12-18T10:12:00Z',
    items: ['NUMBRD Classic Logo Cap (Off-White)']
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TX-8921',
    gmailMessageId: 'msg_98a76bc5',
    transactionId: 'UPI/435281902341',
    orderReference: 'NUM-1044',
    amountPaise: 249900,
    currency: 'INR',
    senderEmail: 'alerts@axisbank.com',
    senderDomain: 'axisbank.com',
    subject: 'Alert: Rs. 2,499.00 debited/credited for UPI Ref 435281902341',
    timestamp: '2026-12-18T09:35:12Z',
    status: 'PAID',
    verificationStatus: 'VERIFIED',
    websiteResponse: {
      success: true,
      order_status: 'PAID',
      message: 'Order verified and updated successfully'
    },
    signature: 'sig_sha256_k982j3h4g5f6d7s8a9',
    nonce: 'nonce_8829104',
    logs: [
      { time: '09:35:10', message: 'Email detected from alerts@axisbank.com' },
      { time: '09:35:11', message: 'Transaction extracted: ₹2,499.00 (Ref: NUM-1044)' },
      { time: '09:35:11', message: 'Order NUM-1044 matched (Amount & Ref exact match)' },
      { time: '09:35:12', message: 'Digital signature generated & request signed (Keystore Ed25519)' },
      { time: '09:35:12', message: 'Website accepted verification request' },
      { time: '09:35:12', message: 'Order status updated to PAID' }
    ]
  }
];

export const INITIAL_RULES: EmailRule[] = [
  {
    id: 'rule_1',
    name: 'Axis Bank UPI Alerts',
    enabled: true,
    senderEmail: 'alerts@axisbank.com',
    senderDomain: 'axisbank.com',
    subjectKeyword: 'UPI',
    currency: 'INR',
    extractPattern: 'UPI'
  },
  {
    id: 'rule_2',
    name: 'Paytm Payment Gateway',
    enabled: true,
    senderEmail: 'no-reply@paytm.com',
    senderDomain: 'paytm.com',
    subjectKeyword: 'Successful',
    currency: 'INR',
    extractPattern: 'GENERIC_GATEWAY'
  },
  {
    id: 'rule_3',
    name: 'Razorpay Instant Notifications',
    enabled: true,
    senderEmail: 'alerts@razorpay.com',
    senderDomain: 'razorpay.com',
    subjectKeyword: 'Payment Received',
    currency: 'INR',
    extractPattern: 'GENERIC_GATEWAY'
  },
  {
    id: 'rule_4',
    name: 'Google Pay Business Alerts',
    enabled: true,
    senderEmail: 'gpay-merchant@google.com',
    senderDomain: 'google.com',
    subjectKeyword: 'received',
    currency: 'INR',
    extractPattern: 'UPI'
  }
];

export const INITIAL_WEBSITE_CONFIG: WebsiteConfig = {
  apiUrl: 'https://numbrd.store/api/payment-bridge/verify',
  apiKey: 'numbrd_bridge_live_88a7b6c5d432',
  publicKey: 'pub_keystore_ed25519_9a8b7c6d5e4f3a2b1',
  isConnected: true,
  lastPingTime: '10:15 AM Today'
};

export const INITIAL_GMAIL_CONFIG: GmailConfig = {
  email: 'anjali8879150577@gmail.com',
  isConnected: true,
  lastSyncTime: '10:14 AM Today',
  syncIntervalMinutes: 5
};

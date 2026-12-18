export type TransactionStatus = 
  | 'PENDING'
  | 'PAYMENT_DETECTED'
  | 'PAID'
  | 'UNMATCHED'
  | 'MANUAL_REVIEW'
  | 'FAILED'
  | 'EXPIRED';

export type VerificationStatus = 
  | 'VERIFIED'
  | 'UNVERIFIED'
  | 'SIGNATURE_INVALID'
  | 'AMOUNT_MISMATCH'
  | 'DUPLICATE'
  | 'QUEUED';

export interface Order {
  id: string; // e.g. "NUM-1042"
  customerName: string;
  expectedAmountPaise: number; // e.g. 79900 for ₹799.00
  currency: string; // "INR"
  status: 'PENDING' | 'PAID' | 'CANCELLED' | 'EXPIRED';
  createdAt: string;
  items: string[];
}

export interface Transaction {
  id: string;
  gmailMessageId: string;
  transactionId: string; // e.g. "TXN123456789"
  orderReference: string; // e.g. "NUM-1042"
  amountPaise: number;
  currency: string;
  senderEmail: string;
  senderDomain: string;
  subject: string;
  timestamp: string;
  status: TransactionStatus;
  verificationStatus: VerificationStatus;
  websiteResponse?: {
    success: boolean;
    order_status: string;
    message?: string;
  };
  signature: string;
  nonce: string;
  isOfflineQueued?: boolean;
  logs: {
    time: string;
    message: string;
  }[];
}

export interface EmailRule {
  id: string;
  name: string;
  enabled: boolean;
  senderEmail: string;
  senderDomain: string;
  subjectKeyword: string;
  minAmountPaise?: number;
  currency: string;
  extractPattern: 'UPI' | 'BANK_SMS' | 'GENERIC_GATEWAY';
}

export interface WebsiteConfig {
  apiUrl: string;
  apiKey: string;
  publicKey: string;
  isConnected: boolean;
  lastPingTime?: string;
}

export interface GmailConfig {
  email: string;
  isConnected: boolean;
  lastSyncTime: string;
  syncIntervalMinutes: number;
}

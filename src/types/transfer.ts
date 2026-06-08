export type TransferStatus =
  | "processing"
  | "completed"
  | "failed"
  | "cancelled"
  | "compliance_review";

export type FailureReason =
  | "limit_exceeded"
  | "recipient_bank_rejected"
  | "compliance_hold"
  | "insufficient_funds";

export interface Recipient {
  name: string;
  iban?: string;
  accountNumber?: string;
  bank: string;
  country: string;
}

export interface TimelineStep {
  status: string;
  timestamp: string;
  description: string;
}

export interface Transfer {
  id: string;
  status: TransferStatus;
  amount: number;
  sourceCurrency: string;
  targetCurrency: string;
  exchangeRate: number;
  fee: number;
  targetAmount: number;
  recipient: Recipient;
  timeline: TimelineStep[];
  failureReason?: FailureReason;
  estimatedArrival?: string;
  cancellable: boolean;
}

export interface TransferLimits {
  daily: { limit: number; used: number; currency: string };
  monthly: { limit: number; used: number; currency: string };
}

import type { Transfer, TransferLimits } from "../types/transfer";

export const transferId = "transfer-001";

export const mockDelays = {
  transfer: 1000,
  transferAction: 800,
  limits: 600,
};

function hoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function createTransferFixture(): Transfer {
  return {
    id: transferId,
    status: "compliance_review",
    amount: 120000,
    sourceCurrency: "GBP",
    targetCurrency: "EUR",
    exchangeRate: 1.17,
    fee: 250,
    targetAmount: 139854,
    cancellable: true,
    recipient: {
      name: "Maria Garcia",
      iban: "ES91 2100 0418 4502 0005 1332",
      bank: "CaixaBank",
      country: "Spain",
    },
    timeline: [
      {
        status: "initiated",
        timestamp: hoursAgo(3),
        description: "Transfer initiated",
      },
      {
        status: "processing",
        timestamp: hoursAgo(2),
        description: "Sent to payment network",
      },
      {
        status: "compliance_review",
        timestamp: hoursAgo(1),
        description: "Under compliance review",
      },
    ],
  };
}

export const transferLimitsFixture: TransferLimits = {
  daily: { limit: 500000, used: 120000, currency: "GBP" },
  monthly: { limit: 2000000, used: 340000, currency: "GBP" },
};

export const transferNotFoundFixture = {
  message: "Transfer not found",
  code: "not_found",
};

export const cancelTransferFixture = { success: true };

export const retryTransferFixture = { newTransferId: "transfer-002" };

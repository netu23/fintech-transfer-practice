import { rest } from "msw";
import type { Transfer, TransferLimits } from "../types/transfer";

const transferId = "transfer-001";

function hoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function buildTransfer(): Transfer {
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

const transferLimits: TransferLimits = {
  daily: { limit: 500000, used: 120000, currency: "GBP" },
  monthly: { limit: 2000000, used: 340000, currency: "GBP" },
};

export const handlers = [
  rest.get("/api/transfers/:id", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(1000),
        ctx.status(404),
        ctx.json({ message: "Transfer not found", code: "not_found" })
      );
    }

    return res(ctx.delay(1000), ctx.status(200), ctx.json(buildTransfer()));
  }),

  rest.post("/api/transfers/:id/cancel", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(800),
        ctx.status(404),
        ctx.json({ message: "Transfer not found", code: "not_found" })
      );
    }

    return res(ctx.delay(800), ctx.status(200), ctx.json({ success: true }));
  }),

  rest.post("/api/transfers/:id/retry", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(800),
        ctx.status(404),
        ctx.json({ message: "Transfer not found", code: "not_found" })
      );
    }

    return res(
      ctx.delay(800),
      ctx.status(200),
      ctx.json({ newTransferId: "transfer-002" })
    );
  }),

  rest.get("/api/transfers/limits", (req, res, ctx) => {
    return res(ctx.delay(600), ctx.status(200), ctx.json(transferLimits));
  }),
];

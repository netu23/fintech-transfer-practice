import { rest } from "msw";
import {
  cancelTransferFixture,
  createTransferFixture,
  mockDelays,
  retryTransferFixture,
  transferId,
  transferLimitsFixture,
  transferNotFoundFixture,
} from "./fixtures";

export const handlers = [
  rest.get("/api/transfers/:id", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(mockDelays.transfer),
        ctx.status(404),
        ctx.json(transferNotFoundFixture)
      );
    }

    return res(
      ctx.delay(mockDelays.transfer),
      ctx.status(200),
      ctx.json(createTransferFixture())
    );
  }),

  rest.post("/api/transfers/:id/cancel", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(mockDelays.transferAction),
        ctx.status(404),
        ctx.json(transferNotFoundFixture)
      );
    }

    return res(
      ctx.delay(mockDelays.transferAction),
      ctx.status(200),
      ctx.json(cancelTransferFixture)
    );
  }),

  rest.post("/api/transfers/:id/retry", (req, res, ctx) => {
    if (req.params.id !== transferId) {
      return res(
        ctx.delay(mockDelays.transferAction),
        ctx.status(404),
        ctx.json(transferNotFoundFixture)
      );
    }

    return res(
      ctx.delay(mockDelays.transferAction),
      ctx.status(200),
      ctx.json(retryTransferFixture)
    );
  }),

  rest.get("/api/transfers/limits", (req, res, ctx) => {
    return res(
      ctx.delay(mockDelays.limits),
      ctx.status(200),
      ctx.json(transferLimitsFixture)
    );
  }),
];

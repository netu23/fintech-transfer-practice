import { useState } from "react";
import type { AsyncState } from "../types/async";

interface CancelResponse {
  success: boolean;
}

interface RetryResponse {
  newTransferId: string;
}

export function useTransferActions(transferId: string) {
  const [cancelState, setCancelState] = useState<AsyncState<CancelResponse>>({
    status: "idle",
  });
  const [retryState, setRetryState] = useState<AsyncState<RetryResponse>>({
    status: "idle",
  });

  async function cancel() {
    setCancelState({ status: "loading" });
    const response = await fetch(`/api/transfers/${transferId}/cancel`, {
      method: "POST",
    });
    // TODO: Check response.ok here and map failed responses to ApiError.
    // TODO: On success, setCancelState to success. The caller should update the
    // displayed transfer status to "cancelled" without refetching.
    return response;
  }

  async function retry() {
    setRetryState({ status: "loading" });
    const response = await fetch(`/api/transfers/${transferId}/retry`, {
      method: "POST",
    });
    // TODO: Follow the same success/error pattern as cancel.
    return response;
  }

  return { cancel, cancelState, retry, retryState };
}

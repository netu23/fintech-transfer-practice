import {
  cancelTransferFixture,
  createTransferFixture,
  mockDelays,
  retryTransferFixture,
  transferId,
  transferLimitsFixture,
  transferNotFoundFixture,
} from "./fixtures";

type FetchInput = Parameters<typeof window.fetch>[0];
type FetchInit = Parameters<typeof window.fetch>[1];

declare global {
  interface Window {
    __transferPracticeFetchFallbackInstalled?: boolean;
    __transferPracticeOriginalFetch?: typeof window.fetch;
  }
}

function wait(milliseconds: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function getUrl(input: FetchInput) {
  const value = typeof input === "string" || input instanceof URL ? input : input.url;
  return new URL(value, window.location.origin);
}

function getMethod(input: FetchInput, init: FetchInit) {
  if (init?.method) {
    return init.method.toUpperCase();
  }

  if (typeof input !== "string" && !(input instanceof URL)) {
    return input.method.toUpperCase();
  }

  return "GET";
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function isTransferPath(pathname: string) {
  return pathname === `/api/transfers/${transferId}`;
}

function isTransferActionPath(pathname: string, action: "cancel" | "retry") {
  return pathname === `/api/transfers/${transferId}/${action}`;
}

export function installFetchFallback() {
  if (window.__transferPracticeFetchFallbackInstalled) {
    return;
  }

  const originalFetch = window.fetch.bind(window);
  window.__transferPracticeOriginalFetch = originalFetch;

  window.fetch = async (input: FetchInput, init?: FetchInit) => {
    const url = getUrl(input);
    const method = getMethod(input, init);

    if (method === "GET" && isTransferPath(url.pathname)) {
      await wait(mockDelays.transfer);
      return jsonResponse(createTransferFixture());
    }

    if (method === "GET" && url.pathname === "/api/transfers/limits") {
      await wait(mockDelays.limits);
      return jsonResponse(transferLimitsFixture);
    }

    if (method === "POST" && isTransferActionPath(url.pathname, "cancel")) {
      await wait(mockDelays.transferAction);
      return jsonResponse(cancelTransferFixture);
    }

    if (method === "POST" && isTransferActionPath(url.pathname, "retry")) {
      await wait(mockDelays.transferAction);
      return jsonResponse(retryTransferFixture);
    }

    if (url.pathname.startsWith("/api/transfers/")) {
      await wait(mockDelays.transfer);
      return jsonResponse(transferNotFoundFixture, 404);
    }

    return originalFetch(input, init);
  };

  window.__transferPracticeFetchFallbackInstalled = true;
}

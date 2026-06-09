import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

function isStackBlitzPreview() {
  return window.location.hostname.endsWith(".webcontainer.io");
}

async function installFetchFallback() {
  const { installFetchFallback: install } = await import("./mocks/fetchFallback");
  install();
}

async function enableMocking() {
  if (process.env.NODE_ENV !== "development") {
    return;
  }

  if (isStackBlitzPreview()) {
    return installFetchFallback();
  }

  try {
    const { worker } = await import("./mocks/browser");
    return await worker.start({
      onUnhandledRequest: "bypass",
    });
  } catch (error) {
    console.warn("MSW worker failed to start. Using fetch fallback.", error);
    return installFetchFallback();
  }
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

enableMocking().then(() => {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});

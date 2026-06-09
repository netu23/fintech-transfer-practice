# Fintech-Style Money Transfer Practice

This repository is a StackBlitz-friendly React + TypeScript practice problem for a frontend engineer interview. It simulates a partially built transfer-status page where the API is already mocked and the candidate continues implementation under interview-like constraints.

## Stack

- Create React App with the TypeScript template
- Jest + React Testing Library
- MSW v1 for API mocking
- CSS Modules
- Native `fetch()`

No Tailwind, component libraries, Axios, React Query, or SWR.

## How To Run

```bash
npm install
npm start
```

Run the starter tests:

```bash
npm test
```

Build the production bundle:

```bash
npm run build
```

## StackBlitz Import

Push this repository to GitHub, then choose **Import from GitHub** in StackBlitz. StackBlitz will detect the CRA `start` script and run the app. If the mock API ever fails after dependency changes, run:

```bash
npm run msw:init
```

## Interview Scenario

A customer's international bank transfer is stuck in compliance review. They want to understand the current status, see the FX breakdown, track timeline progress, check transfer limits when relevant, and cancel the transfer if needed.

The starter app intentionally leaves the important interview work as TODOs while keeping the project runnable.

## Main Tasks

1. Finish `useTransferActions`.
   - Handle non-OK responses as `ApiError`.
   - Set success and error states.
   - Add the retry action.

2. Complete `TransferDetail`.
   - Show the compliance review banner.
   - Format transfer amounts with `formatCurrency`.
   - Color-code statuses.
   - Hide the cancel button when `cancellable === false`.
   - Disable cancel while the cancel request is in flight.
   - Update the displayed status to `cancelled` without refetching after successful cancel.
   - Render `TransferLimits` when `failureReason === "limit_exceeded"`.

3. Complete `TransferTimeline`.
   - Highlight the last timeline step as the current step.
   - Format timestamps as `2 Jun, 14:32`.

4. Build `FXBreakdown`.
   - Show the calculation clearly.
   - Use `formatCurrency` for every amount.

5. Build `TransferLimits`.
   - Fetch `/api/transfers/limits` using `useFetch`.
   - Show daily and monthly progress bars.
   - Handle loading and error states.

6. Replace the `it.todo` tests in `src/App.test.tsx` with real tests.

## Mock API

MSW handlers live in `src/mocks/handlers.ts`.

- `GET /api/transfers/transfer-001`
- `POST /api/transfers/transfer-001/cancel`
- `POST /api/transfers/transfer-001/retry`
- `GET /api/transfers/limits`

The app starts MSW automatically in development and the test server is configured in `src/setupTests.ts`.

When the app runs on StackBlitz WebContainers, it uses a development-only
`fetch` fallback instead of the MSW browser worker because project-owned service
workers can fail in that environment. Local development and Jest tests still use
MSW.

## Code Quality Constraints

- No `any`.
- Keep components focused and small.
- Prefer exhaustive handling for status variants.
- Use `Intl` formatting helpers.
- Do not change the test runner.
- Do not add a data-fetching library.

import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the transfer loading state", () => {
  render(<App />);

  expect(screen.getByText(/loading transfer/i)).toBeInTheDocument();
});

it.todo("shows compliance review banner for compliance_review status");
it.todo("cancel button is present when cancellable is true");
it.todo("cancel button is disabled while cancel POST is in-flight");
it.todo("hides cancel button when cancellable is false");
it.todo("shows FX breakdown with correct values");

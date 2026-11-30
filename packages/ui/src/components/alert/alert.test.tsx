import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Alert } from "./alert";

it("announces errors with role=alert and can be dismissed", () => {
  const onDismiss = vi.fn();
  render(
    <Alert tone="error" title="Scan failed" onDismiss={onDismiss}>
      Check your file and try again.
    </Alert>,
  );
  expect(screen.getByRole("alert")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  expect(onDismiss).toHaveBeenCalledOnce();
});

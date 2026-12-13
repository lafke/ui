import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { StatusBadge } from "./status-badge";
it("provides status text without relying on color", () => {
  const { rerender } = render(<StatusBadge status="passed" />);
  expect(screen.getByText("Passed").getAttribute("data-tone")).toBe("success");
  rerender(<StatusBadge status="failed">Build failed</StatusBadge>);
  expect(screen.getByText("Build failed").getAttribute("data-tone")).toBe("error");
});

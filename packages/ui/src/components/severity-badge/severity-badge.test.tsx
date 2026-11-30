import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SeverityBadge } from "./severity-badge";

it("renders the severity label with its tone", () => {
  render(<SeverityBadge severity="moderate" />);
  const badge = screen.getByText("Moderate");
  expect(badge.getAttribute("data-tone")).toBe("warning");
});

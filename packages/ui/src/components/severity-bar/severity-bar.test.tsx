import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SeverityBar } from "./severity-bar";
it("describes the distribution and handles empty counts", () => {
  const { rerender } = render(
    <SeverityBar counts={{ critical: 2, low: 7, high: -1 }} showLegend={false} />,
  );
  expect(screen.getByRole("img", { name: "Findings: Critical 2, Low 7" })).toBeTruthy();
  rerender(<SeverityBar counts={{ low: NaN }} />);
  expect(screen.getByRole("img", { name: "Findings: 0" })).toBeTruthy();
});

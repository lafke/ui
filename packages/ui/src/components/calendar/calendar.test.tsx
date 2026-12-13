import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Calendar } from "../..";

const day = (name: RegExp) => screen.getByRole("gridcell", { name });
const press = (key: string, shiftKey = false) =>
  fireEvent.keyDown(document.activeElement!, { key, shiftKey });
const focused = () => document.activeElement?.getAttribute("aria-label");

describe("Calendar", () => {
  it("names the grid by its month and puts days in rows", () => {
    render(<Calendar defaultValue={new Date(2026, 5, 18)} />);
    const grid = screen.getByRole("grid", { name: "June 2026" });
    expect(screen.getByRole("columnheader", { name: "Monday" })).toBeTruthy();
    for (const row of screen.getAllByRole("row")) expect(row.children).toHaveLength(7);
    expect(grid.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    expect(day(/June 18, 2026/).getAttribute("tabindex")).toBe("0");
  });

  it("moves focus with the date picker keys", () => {
    render(<Calendar defaultValue={new Date(2026, 0, 31)} />);
    day(/January 31, 2026/).focus();
    press("PageDown");
    expect(focused()).toMatch(/February 28, 2026/);
    expect(screen.getByRole("grid", { name: "February 2026" })).toBeTruthy();
    press("ArrowRight");
    expect(focused()).toMatch(/March 1, 2026/);
    press("ArrowUp");
    expect(focused()).toMatch(/February 22, 2026/);
    press("Home");
    expect(focused()).toMatch(/February 16, 2026/);
    press("End");
    expect(focused()).toMatch(/February 22, 2026/);
    press("PageUp", true);
    expect(focused()).toMatch(/February 22, 2025/);
  });

  it("names the ends of a range", () => {
    render(
      <Calendar
        mode="range"
        defaultValue={{ from: new Date(2026, 5, 15), to: new Date(2026, 5, 17) }}
      />,
    );
    expect(screen.getByRole("grid").getAttribute("aria-multiselectable")).toBe("true");
    expect(day(/June 15, 2026, start of range/)).toBeTruthy();
    expect(day(/June 17, 2026, end of range/)).toBeTruthy();
  });
});

it("shows the month of a value set from outside", () => {
  const { rerender } = render(<Calendar value={new Date(2026, 0, 15)} />);
  fireEvent.click(screen.getByRole("button", { name: "Next month" }));
  expect(screen.getByText("February 2026")).toBeTruthy();
  // The same day again does not undo the browsing.
  rerender(<Calendar value={new Date(2026, 0, 15, 12)} />);
  expect(screen.getByText("February 2026")).toBeTruthy();
  rerender(<Calendar value={new Date(2025, 5, 1)} />);
  expect(screen.getByText("June 2025")).toBeTruthy();
});

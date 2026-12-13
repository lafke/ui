import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { FilterBuilder } from "./filter-builder";
it("edits a text condition and removes it", () => {
  const change = vi.fn();
  render(
    <FilterBuilder fields={[{ value: "package", label: "Package" }]} onValueChange={change} />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Add condition" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Value 1" }), {
    target: { value: "react" },
  });
  expect(change).toHaveBeenLastCalledWith({
    match: "all",
    rules: [{ field: "package", operator: "is", value: "react" }],
  });
  fireEvent.click(screen.getByRole("button", { name: "Remove condition 1" }));
  expect(change).toHaveBeenLastCalledWith({ match: "all", rules: [] });
});

it("moves the focus to what was added, and keeps it after a removal", () => {
  render(<FilterBuilder fields={[{ value: "name", label: "Name" }]} />);
  const add = screen.getByRole("button", { name: "Add condition" });
  fireEvent.click(add);
  expect(document.activeElement).toBe(screen.getByRole("combobox", { name: "Field 1" }));
  fireEvent.click(screen.getByRole("button", { name: "Remove condition 1" }));
  expect(document.activeElement).toBe(add);
});

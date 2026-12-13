import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { KeyValueInput } from "./key-value-input";
it("adds, edits and removes ordered pairs", () => {
  const change = vi.fn();
  render(<KeyValueInput label="Headers" defaultValue={[]} onValueChange={change} />);
  const add = screen.getByRole("button", { name: "Add pair" });
  fireEvent.click(add);
  expect(document.activeElement).toBe(screen.getByLabelText("Key 1"));
  fireEvent.change(screen.getByLabelText("Value 1"), { target: { value: "api" } });
  expect(change).toHaveBeenLastCalledWith([{ key: "", value: "api" }]);
  fireEvent.click(screen.getByRole("button", { name: "Remove pair 1" }));
  expect(document.activeElement).toBe(add);
  expect(change).toHaveBeenLastCalledWith([]);
});

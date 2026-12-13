import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ColorPickerField } from "./color-picker-field";

it("keeps the caret while typing and completes a short colour on blur", () => {
  const change = vi.fn();
  render(<ColorPickerField label="Accent" onValueChange={change} />);
  const input = screen.getByRole<HTMLInputElement>("textbox", { name: "Accent" });
  fireEvent.blur(input);
  expect(change).not.toHaveBeenCalled();
  input.focus();
  fireEvent.change(input, { target: { value: "#0a57F5", selectionStart: 3, selectionEnd: 3 } });
  expect(input.value).toBe("#0A57F5");
  expect(input.selectionStart).toBe(3);
  fireEvent.change(input, { target: { value: "f0a" } });
  fireEvent.blur(input);
  expect(input.value).toBe("#FF00AA");
  expect(change).toHaveBeenLastCalledWith("#FF00AA");
});

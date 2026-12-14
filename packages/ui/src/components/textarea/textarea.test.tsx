import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Textarea } from "./textarea";

it("can be dragged taller unless resizable is turned off", () => {
  const { rerender } = render(<Textarea label="Notes" />);
  const notes = () => screen.getByRole("textbox", { name: "Notes" });
  expect(notes().classList).toContain("resize-y");
  rerender(<Textarea label="Notes" resizable={false} />);
  expect(notes().classList).toContain("resize-none");
  expect(notes().classList).not.toContain("resize-y");
  expect(notes().hasAttribute("resizable")).toBe(false);
});

import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { TextField } from "./text-field";

it("labels the input and links the description", () => {
  render(<TextField label="Project name" description="Visible only to your organization." />);
  const input = screen.getByLabelText("Project name");
  const description = screen.getByText("Visible only to your organization.");
  expect(input.getAttribute("aria-describedby")).toBe(description.id);
});

it("marks the input invalid and shows the error instead of the description", () => {
  render(<TextField label="Project name" description="Hint" error="Please enter a valid value." />);
  expect(screen.getByLabelText("Project name").getAttribute("aria-invalid")).toBe("true");
  expect(screen.queryByText("Hint")).toBeNull();
  expect(screen.getByText("Please enter a valid value.")).toBeTruthy();
});

it("focuses the input from a decoration, but leaves a button its own click", () => {
  render(
    <TextField
      label="Registry"
      startAdornment={<span>https://</span>}
      endAdornment={<button>Test</button>}
    />,
  );
  const input = screen.getByRole("textbox", { name: "Registry" });
  fireEvent.click(screen.getByRole("button", { name: "Test" }));
  expect(document.activeElement).not.toBe(input);
  fireEvent.click(screen.getByText("https://"));
  expect(document.activeElement).toBe(input);
});

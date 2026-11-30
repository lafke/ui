import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Button } from "./button";

it("calls onClick", () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(onClick).toHaveBeenCalledOnce();
});

it("ignores clicks while loading and reports busy", () => {
  const onClick = vi.fn();
  render(
    <Button loading onClick={onClick}>
      Saving…
    </Button>,
  );
  const button = screen.getByRole("button");
  fireEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
  expect(button.getAttribute("aria-busy")).toBe("true");
});

it("defaults to type=button so it never submits a form by accident", () => {
  render(<Button>Save</Button>);
  expect(screen.getByRole("button").getAttribute("type")).toBe("button");
});

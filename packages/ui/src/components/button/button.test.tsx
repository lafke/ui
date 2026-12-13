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

it("preserves the public hooks when a consumer overrides a utility", () => {
  render(
    <Button tone="danger" size="large" className="custom px-2" disabled>
      Remove
    </Button>,
  );
  const button = screen.getByRole("button", { name: "Remove" });
  expect(button.dataset.tone).toBe("danger");
  expect(button.dataset.size).toBe("large");
  expect([...button.classList]).toEqual(
    expect.arrayContaining(["lafke-button", "custom", "px-2", "bg-lafke-danger"]),
  );
  expect(button.classList.contains("px-6")).toBe(false);
});

it("does not send its form again while loading", () => {
  const submit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  const { container } = render(
    <form onSubmit={submit}>
      <Button type="submit" loading>
        Saving
      </Button>
    </form>,
  );
  fireEvent.click(container.querySelector("button")!);
  expect(submit).not.toHaveBeenCalled();
});

import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { CopyButton } from "./copy-button";
it("confirms a successful clipboard write", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  try {
    render(<CopyButton text="abc" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
    expect(writeText).toHaveBeenCalledWith("abc");
  } finally {
    vi.unstubAllGlobals();
  }
});

it("uses the default icon button size and supports compact controls", () => {
  const { rerender } = render(<CopyButton text="abc" />);
  expect(screen.getByRole("button").getAttribute("data-size")).toBe("medium");
  rerender(<CopyButton text="abc" size="small" />);
  expect(screen.getByRole("button").getAttribute("data-size")).toBe("small");
});

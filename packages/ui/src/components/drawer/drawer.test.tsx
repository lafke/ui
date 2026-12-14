import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Drawer } from "./drawer";

it("is moved by translate alone while it is swiped", () => {
  render(<Drawer title="Settings" defaultOpen />);
  // Base UI's inline transform would add the same movement again.
  expect(screen.getByRole("dialog", { name: "Settings" }).classList).toContain("transform-none!");
});

it("keeps a drag from selecting the text it crosses", () => {
  render(<Drawer side="bottom" title="Settings" defaultOpen />);
  const popup = screen.getByRole("dialog", { name: "Settings" });
  expect(popup.querySelector(".lafke-drawer__grab")!.classList).toContain("select-none");
  expect(popup.classList).toContain("data-swiping:select-none");
});

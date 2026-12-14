import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Drawer } from "./drawer";

it("is moved by translate alone while it is swiped", () => {
  render(<Drawer title="Settings" defaultOpen />);
  // Base UI's inline transform would add the same movement again.
  expect(screen.getByRole("dialog", { name: "Settings" }).classList).toContain("transform-none!");
});

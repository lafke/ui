import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ResizablePanels } from "./resizable-panels";

it("goes to either limit, and back to the start on a double click", () => {
  render(<ResizablePanels first="Files" second="Source" defaultSize={40} minSize={20} />);
  const divider = screen.getByRole("separator");
  const size = () => divider.getAttribute("aria-valuenow");
  fireEvent.keyDown(divider, { key: "Home" });
  expect(size()).toBe("20");
  fireEvent.keyDown(divider, { key: "End" });
  expect(size()).toBe("80");
  fireEvent.doubleClick(divider);
  expect(size()).toBe("40");
});

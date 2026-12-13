import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { TreeView } from "./tree-view";

const nodes = [
  { id: "src", label: "src", children: [{ id: "lib main", label: "main.ts" }] },
  { id: "readme", label: "README.md" },
  { id: "license", label: "LICENSE", disabled: true },
];

it("is one tab stop that the arrow keys move through", () => {
  const select = vi.fn();
  render(<TreeView aria-label="Files" nodes={nodes} onSelect={select} />);
  const row = (name: string) => screen.getByRole("treeitem", { name });
  const tabbable = () =>
    screen.getAllByRole("treeitem").filter((item) => item.getAttribute("tabindex") === "0");
  const press = (key: string) => fireEvent.keyDown(document.activeElement!, { key });
  expect(tabbable()).toEqual([row("src")]);
  row("src").focus();
  press("ArrowRight");
  expect(row("src").getAttribute("aria-expanded")).toBe("true");
  press("ArrowRight");
  expect(document.activeElement).toBe(row("main.ts"));
  press("Enter");
  expect(select).toHaveBeenLastCalledWith("lib main");
  press("ArrowLeft");
  expect(document.activeElement).toBe(row("src"));
  press("ArrowLeft");
  expect(screen.queryByRole("treeitem", { name: "main.ts" })).toBeNull();
  press("End");
  expect(document.activeElement).toBe(row("LICENSE"));
  press("Enter");
  expect(select).toHaveBeenCalledOnce();
  press("r");
  expect(document.activeElement).toBe(row("README.md"));
  expect(tabbable()).toEqual([row("README.md")]);
  press("Home");
  expect(document.activeElement).toBe(row("src"));
});

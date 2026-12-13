import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TransferList, type TransferListItem } from "./transfer-list";

afterEach(cleanup);

const items: TransferListItem[] = [
  { value: "npm", label: "npm" },
  { value: "pnpm", label: "pnpm" },
  { value: "cargo", label: "Cargo", description: "Rust" },
  { value: "go", label: "Go modules", disabled: true },
  { value: "pip", label: "pip" },
];

const list = (name: string) => screen.getByRole("listbox", { name });
const names = (name: string) =>
  within(list(name))
    .queryAllByRole("option")
    .map((option) => option.querySelector(".lafke-transfer__text")!.firstChild!.textContent);
const button = (name: string) => screen.getByRole("button", { name });
const key = (name: string, value: string, extra = {}) =>
  fireEvent.keyDown(list(name), { key: value, ...extra });

describe("TransferList", () => {
  it("names the group and both multi-select lists", () => {
    render(<TransferList label="Ecosystems" items={items} />);
    expect(screen.getByRole("group", { name: "Ecosystems" })).toBeTruthy();
    expect(list("Available").getAttribute("aria-multiselectable")).toBe("true");
    expect(names("Chosen")).toEqual([]);
    expect(button("Add selected").getAttribute("aria-disabled")).toBe("true");
  });

  it("moves the selected items and announces it", () => {
    const change = vi.fn();
    render(<TransferList label="Ecosystems" items={items} onValueChange={change} />);
    fireEvent.click(screen.getByRole("option", { name: "pnpm" }));
    fireEvent.click(screen.getByRole("option", { name: "npm" }));
    expect(screen.getByText("2 of 5 selected")).toBeTruthy();
    button("Add selected").focus();
    fireEvent.click(button("Add selected"));
    expect(change).toHaveBeenLastCalledWith(["npm", "pnpm"]);
    expect(names("Chosen")).toEqual(["npm", "pnpm"]);
    expect(screen.getByRole("status").textContent).toBe("2 items moved to Chosen.");
    // The emptied button keeps the focus.
    expect(document.activeElement).toBe(button("Add selected"));
  });

  it("leaves disabled items where they are", () => {
    const change = vi.fn();
    render(
      <TransferList
        label="Ecosystems"
        items={items}
        defaultValue={["go"]}
        onValueChange={change}
      />,
    );
    fireEvent.click(button("Remove all"));
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("option", { name: "Go modules" }));
    expect(button("Remove selected").getAttribute("aria-disabled")).toBe("true");
    expect(names("Chosen")).toEqual(["Go modules"]);
    fireEvent.click(button("Add all"));
    expect(change).toHaveBeenLastCalledWith(["go", "npm", "pnpm", "cargo", "pip"]);
  });

  it("works with the keyboard alone", () => {
    const change = vi.fn();
    render(<TransferList label="Ecosystems" items={items} onValueChange={change} />);
    const active = (name: string) =>
      document.getElementById(list(name).getAttribute("aria-activedescendant")!)?.textContent;
    key("Available", "ArrowDown");
    expect(active("Available")).toBe("pnpm");
    key("Available", " ");
    key("Available", "ArrowDown", { shiftKey: true });
    key("Available", "Enter");
    expect(change).toHaveBeenLastCalledWith(["pnpm", "cargo"]);
    // The cursor stays where the moved items were.
    expect(active("Available")).toBe("Go modules");
    key("Available", "p");
    expect(active("Available")).toBe("pip");
    key("Available", "Home");
    expect(active("Available")).toBe("npm");
    key("Chosen", "a", { ctrlKey: true });
    key("Chosen", "Delete");
    expect(change).toHaveBeenLastCalledWith([]);
  });

  it("only ticks and unticks on clicks, however quick", () => {
    const change = vi.fn();
    render(<TransferList label="Ecosystems" items={items} onValueChange={change} />);
    const option = screen.getByRole("option", { name: "pnpm" });
    fireEvent.click(option);
    fireEvent.click(option);
    fireEvent.doubleClick(option);
    expect(option.getAttribute("aria-selected")).toBe("false");
    expect(change).not.toHaveBeenCalled();
  });

  it("selects a range with Shift and click", () => {
    render(<TransferList label="Ecosystems" items={items} />);
    fireEvent.click(screen.getByRole("option", { name: "npm" }));
    fireEvent.click(screen.getByRole("option", { name: "pip" }), { shiftKey: true });
    expect(screen.getByText("4 of 5 selected")).toBeTruthy();
  });

  it("only moves what the search shows", () => {
    const change = vi.fn();
    render(<TransferList label="Ecosystems" items={items} searchable onValueChange={change} />);
    fireEvent.click(screen.getByRole("option", { name: "npm" }));
    const search = screen.getByRole("searchbox", { name: "Search Available" });
    fireEvent.change(search, { target: { value: "rust" } });
    expect(names("Available")).toEqual(["Cargo"]);
    fireEvent.click(button("Add all"));
    expect(change).toHaveBeenLastCalledWith(["cargo"]);
    expect(screen.getByText("No matches")).toBeTruthy();
    fireEvent.change(search, { target: { value: "" } });
    expect(screen.getByRole("option", { name: "npm" }).getAttribute("aria-selected")).toBe("false");
  });

  it("follows its owner and submits the chosen values", () => {
    const view = (value: string[]) => (
      <form>
        <TransferList label="Ecosystems" items={items} value={value} name="ecosystem" />
      </form>
    );
    const { container, rerender } = render(view(["pip", "npm"]));
    const data = () => new FormData(container.querySelector("form")!).getAll("ecosystem");
    expect(data()).toEqual(["pip", "npm"]);
    fireEvent.click(button("Remove all"));
    expect(data()).toEqual(["pip", "npm"]);
    rerender(view(["cargo"]));
    expect(names("Chosen")).toEqual(["Cargo"]);
  });

  it("cannot be changed when disabled", () => {
    const change = vi.fn();
    render(<TransferList label="Ecosystems" items={items} disabled onValueChange={change} />);
    fireEvent.click(button("Add all"));
    fireEvent.click(screen.getByRole("option", { name: "npm" }));
    key("Available", "Enter");
    expect(change).not.toHaveBeenCalled();
    expect(list("Available").tabIndex).toBe(-1);
  });

  it("submits and reports only the values it shows", () => {
    const change = vi.fn();
    const field = (all: TransferListItem[]) => (
      <form aria-label="Settings">
        <TransferList
          label="Ecosystems"
          name="ecosystems"
          items={all}
          defaultValue={["npm", "deleted", "npm"]}
          onValueChange={change}
        />
      </form>
    );
    const sent = () => new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("ecosystems");
    // Items that arrive after the value still show it.
    const { rerender } = render(field([]));
    expect(sent()).toEqual([]);
    rerender(field(items));
    expect(names("Chosen")).toEqual(["npm"]);
    expect(sent()).toEqual(["npm"]);
    fireEvent.click(screen.getByRole("option", { name: "pip" }));
    fireEvent.click(button("Add selected"));
    expect(change).toHaveBeenLastCalledWith(["npm", "pip"]);
    rerender(field(items.filter((item) => item.value !== "pip")));
    expect(sent()).toEqual(["npm"]);
  });
});

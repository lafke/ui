import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { formatHotkey, parseHotkey } from "../../utils/hotkey";
import { CommandPalette } from "./command-palette";

const commands = [{ id: "a", label: "Create project" }];

function press(init: KeyboardEventInit, target: Element | Document = document) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init }),
    );
  });
}

describe("hotkey syntax", () => {
  it("maps mod to Cmd on Apple devices and to Ctrl elsewhere", () => {
    expect(parseHotkey("mod+k", true)).toMatchObject({ key: "k", meta: true, ctrl: false });
    expect(parseHotkey("mod+k", false)).toMatchObject({ key: "k", meta: false, ctrl: true });
    expect(parseHotkey("ctrl+alt+shift+p", true)).toMatchObject({
      ctrl: true,
      alt: true,
      shift: true,
    });
  });

  it("writes a hotkey the way it reads on the device", () => {
    expect(formatHotkey("mod+k", true)).toBe("⌘ K");
    expect(formatHotkey("mod+k", false)).toBe("Ctrl K");
  });
});

describe("CommandPalette search results", () => {
  const articles = [
    { id: "a", label: "Trust model", description: "How dependency trust is recorded." },
    { id: "b", label: "Privacy", description: "Your source code is never uploaded." },
  ];

  it("shows the description under the label and searches it too", async () => {
    render(<CommandPalette commands={articles} defaultOpen />);
    expect(await screen.findByText("How dependency trust is recorded.")).toBeTruthy();
    expect(screen.getByText("↵ Open")).toBeTruthy();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "uploaded" } });
    expect(screen.queryByText("Trust model")).toBeNull();
    expect(screen.getByText("Privacy")).toBeTruthy();
  });

  it("runs the chosen result and closes the palette", async () => {
    const onSelect = vi.fn();
    render(
      <CommandPalette
        defaultOpen
        commands={[{ id: "a", label: "Trust model", description: "x", onSelect }]}
      />,
    );
    await screen.findByRole("combobox");
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onSelect).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(screen.queryByRole("combobox")).toBeNull());
  });
});

describe("CommandPalette hotkey", () => {
  it("opens with the hotkey and closes with it again", async () => {
    render(<CommandPalette commands={commands} hotkey="ctrl+k" />);
    expect(screen.queryByRole("combobox")).toBeNull();
    press({ key: "k", ctrlKey: true });
    expect(await screen.findByRole("combobox")).toBeTruthy();
    press({ key: "k", ctrlKey: true });
    await vi.waitFor(() => expect(screen.queryByRole("combobox")).toBeNull());
  });

  it("does nothing for other keys or extra modifiers", () => {
    render(<CommandPalette commands={commands} hotkey="ctrl+k" />);
    press({ key: "j", ctrlKey: true });
    press({ key: "k" });
    press({ key: "k", ctrlKey: true, shiftKey: true });
    expect(screen.queryByRole("combobox")).toBeNull();
  });

  it("tells the app about the change so a controlled palette can follow", async () => {
    const onOpenChange = vi.fn();
    render(<CommandPalette commands={commands} hotkey="ctrl+k" onOpenChange={onOpenChange} />);
    press({ key: "k", ctrlKey: true });
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it("ignores a plain-key hotkey while a text field has focus", async () => {
    render(
      <>
        <input aria-label="Name" />
        <CommandPalette commands={commands} hotkey="/" />
      </>,
    );
    press({ key: "/" }, screen.getByLabelText("Name"));
    expect(screen.queryByRole("combobox")).toBeNull();
    press({ key: "/" }, document.body);
    expect(await screen.findByRole("combobox")).toBeTruthy();
  });

  it("does not listen when no hotkey is given", () => {
    render(<CommandPalette commands={commands} />);
    press({ key: "k", ctrlKey: true });
    press({ key: "k", metaKey: true });
    expect(screen.queryByRole("combobox")).toBeNull();
  });
});

describe("CommandPalette keyboard", () => {
  it("leaves keys to the input method while it composes, and counts the results", async () => {
    const onSelect = vi.fn();
    render(<CommandPalette defaultOpen commands={[{ id: "a", label: "開発", onSelect }]} />);
    const input = await screen.findByRole("combobox");
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(onSelect).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "none" } });
    expect(screen.getByRole("status").textContent).toBe("0 results");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    fireEvent.change(input, { target: { value: "開" } });
    expect(screen.getByRole("status").textContent).toBe("1 result");
  });
});

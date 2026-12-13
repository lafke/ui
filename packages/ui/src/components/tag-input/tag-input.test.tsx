import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { TagInput } from "./tag-input";

it("commits trimmed tags, skips duplicates and submits one value per tag", () => {
  const { container } = render(
    <form>
      <TagInput label="Tags" name="tag" />
    </form>,
  );
  const input = screen.getByRole("textbox", { name: "Tags" });
  fireEvent.change(input, { target: { value: "  web " } });
  fireEvent.keyDown(input, { key: "," });
  fireEvent.paste(input, { clipboardData: { getData: () => "web, api\nops，api" } });
  const values = () => new FormData(container.querySelector("form")!).getAll("tag");
  expect(values()).toEqual(["web", "api", "ops"]);
  fireEvent.keyDown(input, { key: "Backspace" });
  fireEvent.click(screen.getByRole("button", { name: "Remove web" }));
  expect(values()).toEqual(["api"]);
  expect(document.activeElement).toBe(input);
});

it("leaves IME composition and controlled values to their owners", () => {
  const change = vi.fn();
  render(<TagInput label="Tags" value={["web"]} onValueChange={change} />);
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: "開発" } });
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  fireEvent.keyDown(input, { key: "Backspace" });
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  expect(change).toHaveBeenCalledWith(["web", "開発"]);
  expect(screen.queryByText("開発")).toBeNull();
});

it("associates the error and disables editing and removal", () => {
  render(<TagInput label="Tags" error="Invalid tag" defaultValue={["web"]} disabled />);
  const input = screen.getByRole("textbox");
  expect(input.hasAttribute("disabled")).toBe(true);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe(screen.getByText("Invalid tag").id);
  expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
});

it("adds the typed tag when focus leaves, but not when the window does", () => {
  const change = vi.fn();
  render(
    <>
      <TagInput label="Keywords" onValueChange={change} />
      <button>Save</button>
    </>,
  );
  const input = screen.getByRole("textbox", { name: "Keywords" });
  input.focus();
  fireEvent.change(input, { target: { value: "audit" } });
  fireEvent.blur(input);
  expect(change).not.toHaveBeenCalled();
  screen.getByRole("button", { name: "Save" }).focus();
  expect(change).toHaveBeenCalledExactlyOnceWith(["audit"]);
});

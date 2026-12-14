import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Checkbox,
  Combobox,
  DatePickerField,
  MultiSelect,
  NumberInput,
  OtpInput,
  Radio,
  RadioGroup,
  Select,
  Slider,
  Switch,
  TagInput,
  TransferList,
  WysiwygEditor,
} from "..";

afterEach(cleanup);

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];
const tick = () => act(() => new Promise((resolve) => setTimeout(resolve, 20)));

function inForm(node: ReactNode) {
  const { container } = render(<form>{node}</form>);
  const form = container.querySelector("form")!;
  return {
    container,
    form,
    sent: () => [...new FormData(form)].map(([key, value]) => `${key}=${String(value)}`).join("&"),
    reset: async () => {
      act(() => form.reset());
      await tick();
    },
  };
}

describe("a required field that is empty", () => {
  it.each([
    ["TagInput", <TagInput label="F" name="f" required />],
    ["TransferList", <TransferList label="F" name="f" items={options} required />],
    ["WysiwygEditor", <WysiwygEditor label="F" name="f" required />],
    ["DatePickerField", <DatePickerField label="F" required />],
    ["Select", <Select label="F" name="f" options={options} required />],
    ["Combobox", <Combobox label="F" name="f" options={options} required />],
    ["MultiSelect", <MultiSelect label="F" name="f" options={options} required />],
    ["NumberInput", <NumberInput label="F" name="f" required />],
    ["OtpInput", <OtpInput label="F" name="f" required />],
    ["Checkbox", <Checkbox name="f" label="F" required />],
  ])("holds back the form: %s", async (_, node) => {
    const { form } = inForm(node);
    await tick();
    expect(form.checkValidity()).toBe(false);
  });

  it("lets the form through once filled", async () => {
    const { form } = inForm(
      <>
        <TagInput label="Tags" required defaultValue={["web"]} />
        <TransferList label="List" items={options} required defaultValue={["a"]} />
        <WysiwygEditor label="Note" required defaultValue="<p>Text</p>" />
        <DatePickerField label="Date" required defaultValue={new Date(2026, 0, 1)} />
        <MultiSelect label="Many" options={options} required defaultValue={[options[0]!]} />
      </>,
    );
    await tick();
    expect(form.checkValidity()).toBe(true);
  });

  it("is not satisfied by a tag that was only typed", () => {
    const { form } = inForm(<TagInput label="Tags" name="tag" required />);
    const input = screen.getByRole("textbox", { name: "Tags" });
    fireEvent.change(input, { target: { value: "web" } });
    expect(form.checkValidity()).toBe(false);
  });

  it("sends the focus to the control", async () => {
    const { container } = inForm(<TransferList label="List" items={options} required />);
    act(() => container.querySelector<HTMLInputElement>(".lafke-required")!.focus());
    expect(document.activeElement).toBe(screen.getByRole("listbox", { name: "Available" }));
  });
});

describe("a form reset", () => {
  it("restores the tags, the lists and the text", async () => {
    const { sent, reset } = inForm(
      <>
        <TagInput label="Tags" name="tag" defaultValue={["web"]} />
        <TransferList label="List" name="list" items={options} defaultValue={["a"]} />
        <WysiwygEditor label="Note" name="note" defaultValue="<p>Old</p>" />
      </>,
    );
    await tick();
    const before = sent();
    expect(before).toBe("tag=web&list=a&note=<p>Old</p>");
    const input = screen.getByRole("textbox", { name: "Tags" });
    fireEvent.change(input, { target: { value: "api" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Add all" }));
    fireEvent.click(screen.getByRole("button", { name: "Bulleted list" }));
    await tick();
    expect(sent()).not.toBe(before);
    await reset();
    expect(sent()).toBe(before);
  });

  it("restores Base UI controls, which do not do it themselves", async () => {
    const { container, sent, reset } = inForm(
      <>
        <Checkbox name="check" label="Check" />
        <Switch name="switch" label="Switch" />
        <RadioGroup name="radio" defaultValue="a" aria-label="Radio">
          <Radio value="a" label="A" />
          <Radio value="b" label="B" />
        </RadioGroup>
        <NumberInput label="Number" name="number" defaultValue={2} />
        <OtpInput label="Code" name="code" length={4} defaultValue="12" />
        <Slider label="Slider" name="slider" defaultValue={20} />
      </>,
    );
    await tick();
    const before = sent();
    const shown = () =>
      [...container.querySelectorAll("[aria-checked]")]
        .map((node) => node.getAttribute("aria-checked"))
        .join();
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("switch"));
    fireEvent.click(screen.getByRole("radio", { name: "B" }));
    const number = screen.getByRole("textbox", { name: "Number" });
    fireEvent.focus(number);
    fireEvent.change(number, { target: { value: "7" } });
    fireEvent.blur(number);
    fireEvent.change(screen.getByRole("textbox", { name: "Digit 3 of 4" }), {
      target: { value: "3" },
    });
    fireEvent.change(container.querySelector('input[type="range"]')!, { target: { value: "90" } });
    await tick();
    expect(sent()).not.toBe(before);
    await reset();
    expect(sent()).toBe(before);
    expect(shown()).toBe("false,false,true,false");
    // And again, on the controls that were mounted by the first reset.
    fireEvent.click(screen.getByRole("switch"));
    await reset();
    expect(sent()).toBe(before);
  });

  it("restores the list fields", async () => {
    const { sent, reset } = inForm(
      <>
        <Select label="Select" name="select" defaultValue="a" options={options} />
        <Combobox label="Combobox" name="combo" defaultValue={options[0]} options={options} />
        <MultiSelect label="Many" name="many" defaultValue={[options[1]!]} options={options} />
      </>,
    );
    await tick();
    fireEvent.click(screen.getByRole("combobox", { name: "Select" }));
    await tick();
    const item = screen.getByRole("option", { name: "Beta" });
    fireEvent.pointerDown(item, { pointerType: "mouse" });
    fireEvent.pointerUp(item, { pointerType: "mouse" });
    fireEvent.click(item);
    await tick();
    expect(sent()).toContain("select=b");
    await reset();
    expect(sent()).toBe("select=a&combo=a&many=b");
  });

  it("follows the reset after a React form action", async () => {
    const action = vi.fn();
    const { container } = render(
      <form action={action}>
        <TagInput label="Tags" name="tag" />
      </form>,
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "web" } });
    fireEvent.keyDown(input, { key: "Enter" });
    await act(async () => container.querySelector("form")!.requestSubmit());
    await tick();
    expect(action).toHaveBeenCalledOnce();
    expect(screen.queryByText("web")).toBeNull();
  });

  it("does nothing when cancelled, and leaves controlled values alone", async () => {
    const change = vi.fn();
    const { container } = render(
      <form onReset={(event) => event.preventDefault()}>
        <TagInput label="Tags" name="tag" />
      </form>,
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "web" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => container.querySelector("form")!.reset());
    await tick();
    expect(screen.getByText("web")).toBeTruthy();
    cleanup();
    const controlled = inForm(
      <TransferList
        label="List"
        name="list"
        items={options}
        value={["b"]}
        onValueChange={change}
      />,
    );
    await controlled.reset();
    expect(controlled.sent()).toBe("list=b");
    expect(change).not.toHaveBeenCalled();
  });
});

it("shares one reset listener between the controls of a page", () => {
  const add = vi.spyOn(document, "addEventListener");
  const remove = vi.spyOn(document, "removeEventListener");
  const resets = (spy: typeof add) => spy.mock.calls.filter(([type]) => type === "reset").length;
  const { unmount } = render(
    <>
      <Checkbox label="One" />
      <Checkbox label="Two" />
      <Switch label="Three" />
    </>,
  );
  expect(resets(add)).toBe(1);
  expect(resets(remove)).toBe(0);
  unmount();
  expect(resets(remove)).toBe(1);
  add.mockRestore();
  remove.mockRestore();
});

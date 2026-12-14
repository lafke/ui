import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OtpInput, type OtpInputProps } from "./otp-input";

afterEach(cleanup);

const cells = () => screen.getAllByRole<HTMLInputElement>("textbox");
const code = () =>
  cells()
    .map((cell) => cell.value)
    .join("");

async function press(index: number, key: string, props?: Partial<OtpInputProps>) {
  const onValueChange = vi.fn();
  render(
    <OtpInput
      label="Code"
      length={4}
      defaultValue="1234"
      error="Incorrect code"
      clearAllOnDelete
      onValueChange={onValueChange}
      {...props}
    />,
  );
  await act(async () => cells()[index]!.focus());
  await act(async () => {
    fireEvent.keyDown(cells()[index]!, { key });
  });
  return onValueChange;
}

describe("OtpInput", () => {
  it("names the first cell with the label and the others by position", () => {
    render(<OtpInput label="Code" length={4} />);
    expect(screen.getByRole("textbox", { name: "Code" })).toBe(cells()[0]);
    expect(screen.getByRole("textbox", { name: "Digit 2 of 4" })).toBe(cells()[1]);
    expect(screen.getByText<HTMLLabelElement>("Code").control).toBe(cells()[0]);
  });
});

describe("OtpInput clearAllOnDelete", () => {
  it.each(["Backspace", "Delete"])("empties a wrong code on %s in the last cell", async (key) => {
    const onValueChange = await press(3, key);
    expect(code()).toBe("");
    expect(onValueChange).toHaveBeenCalledWith("", expect.anything());
    expect(document.activeElement).toBe(cells()[0]);
  });

  it("empties a controlled field through onValueChange", async () => {
    const onValueChange = await press(3, "Backspace", { value: "1234" });
    expect(onValueChange).toHaveBeenCalledWith("", expect.anything());
  });

  it.each([
    ["the option is off", 3, { clearAllOnDelete: false }, "123"],
    ["there is no error", 3, { error: undefined }, "123"],
    ["the cell is not the last", 1, {}, "134"],
  ])("removes one digit when %s", async (_, index, props, left) => {
    await press(index, "Backspace", props);
    expect(code()).toBe(left);
  });

  it("leaves a read-only code alone", async () => {
    await press(3, "Backspace", { readOnly: true });
    expect(code()).toBe("1234");
  });
});

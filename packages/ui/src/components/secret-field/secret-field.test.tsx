import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SecretField } from "./secret-field";
it("does not display the raw value until requested and masks a replacement", () => {
  const { rerender } = render(<SecretField label="Token" value="one" />);
  const input = screen.getByRole("textbox", { name: "Token" }) as HTMLInputElement;
  expect(input.value).not.toBe("one");
  fireEvent.click(screen.getByRole("button", { name: "Show secret" }));
  expect(input.value).toBe("one");
  rerender(<SecretField label="Token" value="two" allowCopy={false} />);
  expect(input.value).not.toBe("two");
  expect(screen.queryByRole("button", { name: "Copy secret" })).toBeNull();
});

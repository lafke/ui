import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { InputGroup } from "./input-group";
it("keeps the adornments out of the input value", () => {
  render(<InputGroup label="Host" prefix="https://" suffix=".dev" defaultValue="lafke" />);
  expect((screen.getByRole("textbox", { name: "Host" }) as HTMLInputElement).value).toBe("lafke");
  expect(screen.getByText(".dev")).toBeTruthy();
});

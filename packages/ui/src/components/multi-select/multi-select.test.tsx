import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { MultiSelect } from "./multi-select";

it("says when nothing matches", async () => {
  render(<MultiSelect label="Ecosystems" options={[{ value: "npm", label: "npm" }]} />);
  const input = screen.getByRole("combobox", { name: "Ecosystems" });
  fireEvent.click(screen.getByRole("button", { name: "Show options" }));
  fireEvent.change(input, { target: { value: "zzz" } });
  expect(await screen.findByText("No results found.")).toBeTruthy();
});

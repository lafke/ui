import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { SearchField } from "./search-field";

it("focuses the input from the shortcut hint", () => {
  render(<SearchField aria-label="Search findings" shortcut="/" />);
  fireEvent.click(screen.getByText("/"));
  expect(document.activeElement).toBe(screen.getByRole("searchbox", { name: "Search findings" }));
});

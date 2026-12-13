import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, it } from "vitest";
import { Pagination } from "./pagination";

function Pages() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={3} onPageChange={setPage} />;
}

it("keeps the focus when an arrow reaches the end", () => {
  render(<Pages />);
  const next = screen.getByRole("button", { name: "Next page" });
  next.focus();
  fireEvent.click(next);
  expect(document.activeElement).toBe(next);
  fireEvent.click(next);
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Page 3" }));
});

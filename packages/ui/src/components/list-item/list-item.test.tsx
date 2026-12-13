import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ListItem } from "./list-item";

it("ignores clicks while it is loading", () => {
  const open = vi.fn();
  const { rerender } = render(<ListItem title="lodash" loading onClick={open} />);
  fireEvent.click(screen.getByRole("button"));
  expect(open).not.toHaveBeenCalled();
  rerender(<ListItem title="lodash" onClick={open} />);
  fireEvent.click(screen.getByRole("button"));
  expect(open).toHaveBeenCalledOnce();
});

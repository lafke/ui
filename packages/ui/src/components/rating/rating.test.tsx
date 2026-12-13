import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Rating } from "./rating";

it("previews a mouse rating without committing it and clears when clicked again", () => {
  const onValueChange = vi.fn();
  const { container } = render(
    <Rating aria-label="Quality" defaultValue={2} onValueChange={onValueChange} />,
  );
  const slider = screen.getByRole("slider", { name: "Quality" });
  const fourth = screen.getByRole("button", { name: "4 of 5" });
  const highlighted = () => container.querySelectorAll("[data-highlighted]");
  fireEvent.pointerOver(fourth, { pointerType: "mouse" });
  expect(highlighted()).toHaveLength(4);
  expect(slider.getAttribute("aria-valuenow")).toBe("2");
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.pointerOut(fourth);
  expect(highlighted()).toHaveLength(2);
  fireEvent.click(fourth);
  expect(onValueChange).toHaveBeenLastCalledWith(4);
  fireEvent.click(fourth);
  expect(highlighted()).toHaveLength(0);
  expect(onValueChange).toHaveBeenLastCalledWith(0);
});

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

it("jumps to either end or to a number, and reads the value out of the total", () => {
  render(<Rating aria-label="Confidence" defaultValue={2} />);
  const rating = screen.getByRole("slider", { name: "Confidence" });
  const value = () => rating.getAttribute("aria-valuetext");
  expect(value()).toBe("2 of 5");
  fireEvent.keyDown(rating, { key: "End" });
  expect(value()).toBe("5 of 5");
  fireEvent.keyDown(rating, { key: "Home" });
  expect(value()).toBe("0 of 5");
  fireEvent.keyDown(rating, { key: "4" });
  expect(value()).toBe("4 of 5");
  fireEvent.keyDown(rating, { key: "1", metaKey: true });
  expect(value()).toBe("4 of 5");
});

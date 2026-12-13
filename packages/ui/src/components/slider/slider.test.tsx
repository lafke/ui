import { fireEvent, render, screen } from "@testing-library/react";
import { it, expect, vi } from "vitest";
import { Slider, RangeSlider } from "./slider";

it("shows optional ticks for decimal steps starting at min", () => {
  const { container, rerender } = render(
    <Slider label="Threshold" min={0.1} max={0.4} step={0.1} defaultValue={0.2} />,
  );
  expect(container.querySelector(".lafke-slider__marks")).toBeNull();
  rerender(
    <Slider label="Threshold" min={0.1} max={0.4} step={0.1} defaultValue={0.2} showSteps />,
  );
  expect(container.querySelectorAll(".lafke-slider__mark")).toHaveLength(4);
  expect(container.querySelector(".lafke-slider__marks")?.getAttribute("aria-hidden")).toBe("true");
  expect(screen.getByRole("slider", { name: "Threshold" })).toBeTruthy();
});

it("shares one scale across both thumbs and changes values by step", () => {
  const onValueChange = vi.fn();
  const { container } = render(
    <RangeSlider
      label="Window"
      min={0}
      max={24}
      step={2}
      showSteps
      defaultValue={[8, 18]}
      onValueChange={onValueChange}
    />,
  );
  expect(container.querySelectorAll(".lafke-slider__mark")).toHaveLength(13);
  const [start, end] = screen.getAllByRole("slider");
  fireEvent.keyDown(start!, { key: "ArrowRight" });
  expect(onValueChange.mock.lastCall?.[0]).toEqual([10, 18]);
  fireEvent.keyDown(end!, { key: "ArrowLeft" });
  expect(onValueChange.mock.lastCall?.[0]).toEqual([10, 16]);
});

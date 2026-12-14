import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Chip } from "./chip";

it("rounds its ends all the way only when it is a pill", () => {
  const { rerender } = render(<Chip>JavaScript</Chip>);
  const chip = () => screen.getByRole("button", { name: "JavaScript" });
  expect(chip().classList).toContain("rounded-md");
  rerender(<Chip pill>JavaScript</Chip>);
  expect(chip().classList).toContain("rounded-full");
  expect(chip().classList).not.toContain("rounded-md");
});

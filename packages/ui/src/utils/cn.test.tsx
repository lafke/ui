import { expect, it } from "vitest";
import { cn } from "./cn";
import { buttonVariants } from "../components/button";

it("merges semantic colors independently of text sizes and border widths", () => {
  expect(
    cn("text-lafke-default text-sm border border-lafke-line", [
      "text-lafke-danger",
      { "border-red-500": true },
    ]),
  ).toBe("text-sm border text-lafke-danger border-red-500");
  expect(cn("text-lg text-xs font-bold font-sans font-lafke-mono")).toBe(
    "text-xs font-bold font-lafke-mono",
  );
});
it("resolves spacing, radius, elevation and motion overrides", () => {
  expect(
    cn(
      "p-1.5 rounded-lg shadow-(--lafke-shadow-xl) ease-lafke-sheet",
      "p-4 rounded-sm shadow-none ease-in",
    ),
  ).toBe("p-4 rounded-sm shadow-none ease-in");
  expect(cn("px-3 h-4 shadow-sm", "px-2 h-11 shadow-(--lafke-shadow-md)")).toBe(
    "px-2 h-11 shadow-(--lafke-shadow-md)",
  );
});
it("keeps button state styles and legacy hooks when overriding defaults", () => {
  const classes = buttonVariants({
    tone: "secondary",
    size: "large",
    className: "bg-lafke-danger px-2 text-lg",
  }).split(" ");
  expect(classes).toEqual(
    expect.arrayContaining([
      "lafke-button",
      "bg-lafke-danger",
      "disabled:bg-lafke-surface-disabled",
      "px-2",
      "text-lg",
      "text-lafke-default",
      "focus-visible:outline-lafke-focus",
    ]),
  );
  for (const original of ["bg-lafke-surface", "px-5", "text-sm"])
    expect(classes).not.toContain(original);
});

it("resolves motion and interaction overrides by modifier", () => {
  expect(
    cn(
      "animate-spin duration-150 hover:bg-lafke-primary",
      "animate-none duration-300 hover:bg-red-500",
    ),
  ).toBe("animate-none duration-300 hover:bg-red-500");
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./logo";

describe("Logo", () => {
  it("is an image named Lafke, in the visual center version and blue by default", () => {
    render(<Logo />);
    const logo = screen.getByRole("img", { name: "Lafke" });
    expect(logo.getAttribute("viewBox")).toBe("0 0 505 210");
    expect(logo.getAttribute("data-variant")).toBe("visual-center");
    expect(logo.querySelector("path")?.getAttribute("fill")).toBe("#0057F5");
  });

  it("uses the unadjusted artwork for the original variant", () => {
    render(<Logo variant="original" tone="white" />);
    const logo = screen.getByRole("img", { name: "Lafke" });
    expect(logo.getAttribute("viewBox")).toBe("0 0 979 361");
    expect(logo.querySelector("path")?.getAttribute("fill")).toBe("#FFFFFF");
  });

  it("hides a decorative logo from assistive technology", () => {
    const { container } = render(<Logo label={null} />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("role")).toBeNull();
  });
});

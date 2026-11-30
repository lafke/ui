import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandBadge } from "../..";

describe("BrandBadge", () => {
  it("is named by its text", () => {
    render(<BrandBadge kind="powered-by" />);
    expect(screen.getByRole("img", { name: "Powered by Lafke" })).toBeTruthy();
    render(<BrandBadge kind="scanned-by" label="Scanned by Lafke in CI" />);
    expect(screen.getByRole("img", { name: "Scanned by Lafke in CI" })).toBeTruthy();
  });

  it("draws the supplied artwork: one text path and five letters", () => {
    const { container } = render(<BrandBadge kind="powered-by" />);
    expect(container.querySelectorAll(".lafke-brand-badge__text")).toHaveLength(1);
    expect(container.querySelectorAll(".lafke-brand-badge__mark")).toHaveLength(5);
  });

  it("picks the size from the layout", () => {
    const wide = render(<BrandBadge kind="powered-by" variant="outline" />).container.firstChild;
    expect((wide as SVGElement).getAttribute("viewBox")).toBe("0 0 256 64");
    const stacked = render(<BrandBadge kind="powered-by" variant="stacked" />).container.firstChild;
    expect((stacked as SVGElement).getAttribute("viewBox")).toBe("0 0 256 128");
    const tight = render(<BrandBadge kind="powered-by" variant="stacked-tight" />).container
      .firstChild;
    expect((tight as SVGElement).getAttribute("width")).toBe("68");
  });

  it("has a background only when the style has one", () => {
    expect(
      render(<BrandBadge kind="powered-by" />).container.querySelector(
        ".lafke-brand-badge__background",
      ),
    ).toBeTruthy();
    expect(
      render(<BrandBadge kind="powered-by" variant="inline" />).container.querySelector(
        ".lafke-brand-badge__background",
      ),
    ).toBeNull();
  });

  it("uses the dark palette only where there is no background", () => {
    const flat = render(<BrandBadge kind="powered-by" variant="inline" onDark />).container
      .firstChild as SVGElement;
    expect(flat.getAttribute("data-palette")).toBe("flat-dark");
    const solid = render(<BrandBadge kind="powered-by" variant="default" onDark />).container
      .firstChild as SVGElement;
    expect(solid.getAttribute("data-palette")).toBe("default");
  });
});

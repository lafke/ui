import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Marquee } from "../..";

describe("Marquee", () => {
  it("names the content and stops when paused", () => {
    render(
      <Marquee aria-label="Trusted packages" paused>
        <span>react</span>
      </Marquee>,
    );
    const group = screen.getByRole("group", { name: "Trusted packages" });
    expect(group.hasAttribute("data-paused")).toBe(true);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("hides the second copy from focus and assistive technology", () => {
    render(
      <Marquee aria-label="Advisories">
        <a href="#advisory">Advisory</a>
      </Marquee>,
    );
    expect(screen.getAllByRole("link")).toHaveLength(1);
    const copies = screen.getAllByText("Advisory");
    expect(copies).toHaveLength(2);
    expect(copies[1]!.parentElement!.hasAttribute("inert")).toBe(true);
  });
});

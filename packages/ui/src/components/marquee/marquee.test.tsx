import { fireEvent, render, screen } from "@testing-library/react";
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
    expect(copies[0]!.getAttribute("tabindex")).toBeNull();
    expect(copies[1]!.getAttribute("tabindex")).toBe("-1");
    expect(copies[1]!.parentElement!.hasAttribute("inert")).toBe(false);
    // A click goes through, without moving the focus into the hidden copy.
    expect(fireEvent.mouseDown(copies[1]!)).toBe(false);
    expect(fireEvent.click(copies[1]!)).toBe(true);
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, ButtonGroup, IconButton } from "../..";

describe("ButtonGroup", () => {
  it("is a named group of its buttons", () => {
    render(
      <ButtonGroup aria-label="Text style">
        <Button tone="secondary">Bold</Button>
        <IconButton tone="secondary" aria-label="Italic" />
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Text style" });
    expect(group.querySelectorAll("button")).toHaveLength(2);
    expect(group.hasAttribute("data-attached")).toBe(true);
    expect(group.getAttribute("data-orientation")).toBe("horizontal");
  });

  it("can be vertical and detached", () => {
    render(
      <ButtonGroup aria-label="Actions" orientation="vertical" attached={false}>
        <Button>One</Button>
      </ButtonGroup>,
    );
    const group = screen.getByRole("group", { name: "Actions" });
    expect(group.getAttribute("data-orientation")).toBe("vertical");
    expect(group.hasAttribute("data-attached")).toBe(false);
  });
});

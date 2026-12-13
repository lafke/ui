import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Collapsible } from "./collapsible";

afterEach(cleanup);

const button = () => screen.getByRole("button", { name: "Details" });

describe("Collapsible", () => {
  it("shows and hides its content", () => {
    const onOpenChange = vi.fn();
    render(
      <Collapsible title="Details" onOpenChange={onOpenChange}>
        Advisory
      </Collapsible>,
    );
    expect(button().getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("Advisory")).toBeNull();
    fireEvent.click(button());
    expect(button().getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Advisory")).toBeTruthy();
    expect(button().getAttribute("aria-controls")).toBeTruthy();
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("follows a controlled state", () => {
    const { rerender } = render(
      <Collapsible title="Details" open={false}>
        Advisory
      </Collapsible>,
    );
    fireEvent.click(button());
    expect(screen.queryByText("Advisory")).toBeNull();
    rerender(
      <Collapsible title="Details" open>
        Advisory
      </Collapsible>,
    );
    expect(screen.getByText("Advisory")).toBeTruthy();
  });

  it("does not open when disabled", () => {
    render(
      <Collapsible title="Details" variant="plain" disabled>
        Advisory
      </Collapsible>,
    );
    fireEvent.click(button());
    expect(screen.queryByText("Advisory")).toBeNull();
  });

  it("can keep closed content in the form", () => {
    const { container } = render(
      <form>
        <Collapsible title="Details" keepMounted>
          <input name="token" defaultValue="abc" aria-label="Token" />
        </Collapsible>
      </form>,
    );
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(new FormData(container.querySelector("form")!).get("token")).toBe("abc");
  });
});

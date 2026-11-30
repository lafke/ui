import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Prose, ProsePre, proseComponents } from "./prose";

describe("Prose", () => {
  it("adds the lafke-prose class and keeps an extra one", () => {
    const { container } = render(<Prose className="extra">x</Prose>);
    expect(container.firstElementChild?.className).toBe("lafke-prose extra");
  });
});

describe("ProsePre", () => {
  it("takes the language from the code's language-xxx class", () => {
    const { container } = render(
      <ProsePre>
        <code className="language-sh">ls</code>
      </ProsePre>,
    );
    expect(container.querySelector("pre")?.getAttribute("data-language")).toBe("sh");
  });

  it("prefers an explicit data-language", () => {
    const { container } = render(
      <ProsePre data-language="yaml">
        <code className="language-sh">a: 1</code>
      </ProsePre>,
    );
    expect(container.querySelector("pre")?.getAttribute("data-language")).toBe("yaml");
  });

  it("copies the code, not the label, and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(
      <ProsePre>
        <code className="language-sh">{"npm install\nlafke scan ."}</code>
      </ProsePre>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith("npm install\nlafke scan .");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("is what proseComponents uses for pre", () => {
    expect(proseComponents.pre).toBe(ProsePre);
  });
});

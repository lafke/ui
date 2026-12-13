import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { CodeBlock } from "./code-block";

it.each([true, false])(
  "uses custom copy labels and preserves the copied state (inline %s)",
  async (inline) => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    try {
      const { container } = render(
        <CodeBlock inline={inline} code="npm test" copyLabel="Copy snippet" copiedLabel="Done" />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Copy snippet" }));
      expect(await screen.findByRole("button", { name: "Done" })).toBeTruthy();
      expect(writeText).toHaveBeenCalledWith("npm test");
      expect(container.firstElementChild?.hasAttribute("data-copied")).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  },
);

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DiffViewer } from "./diff-viewer";

afterEach(cleanup);

const before = Array.from({ length: 12 }, (_, i) => `line ${i + 1}`).join("\n");
const after = before.replace("line 8", "line eight");
const rows = () => screen.getByRole("table").querySelectorAll(".lafke-diff__row");

describe("DiffViewer", () => {
  it("shows the change with its counts and folds the rest", () => {
    render(<DiffViewer aria-label="Changes" filename="go.mod" before={before} after={after} />);
    const region = screen.getByRole("region", { name: "Changes" });
    expect(region.getAttribute("tabindex")).toBe("0");
    expect(screen.getByText("go.mod")).toBeTruthy();
    expect(screen.getByText("1 added, 1 removed")).toBeTruthy();
    expect(region.textContent).toContain("Removed: line 8");
    expect(region.textContent).toContain("Added: line eight");
    // The one line after the change is too short a stretch to fold.
    expect(rows()).toHaveLength(9);
    fireEvent.click(screen.getByRole("button", { name: "Show 4 unchanged lines" }));
    expect(rows()).toHaveLength(13);
    expect(document.activeElement).toBe(region);
  });

  it("switches between one column and two", () => {
    const onViewChange = vi.fn();
    render(
      <DiffViewer
        aria-label="Changes"
        before={before}
        after={after}
        context={Infinity}
        onViewChange={onViewChange}
      />,
    );
    expect(rows()).toHaveLength(13);
    fireEvent.click(screen.getByRole("tab", { name: "Split" }));
    expect(onViewChange).toHaveBeenCalledWith("split");
    expect(rows()).toHaveLength(12);
    expect(rows()[7]!.textContent).toBe("8−Removed: line 88+Added: line eight");
  });

  it("folds again for another text", () => {
    const { rerender } = render(<DiffViewer aria-label="Changes" before={before} after={after} />);
    fireEvent.click(screen.getByRole("button", { name: "Show 4 unchanged lines" }));
    rerender(
      <DiffViewer aria-label="Changes" before={before} after={after.replace("eight", "8!")} />,
    );
    expect(screen.getByRole("button", { name: "Show 4 unchanged lines" })).toBeTruthy();
  });

  it("says when nothing changed", () => {
    render(<DiffViewer aria-label="Changes" before={before} after={before} />);
    expect(screen.getByText("No changes.")).toBeTruthy();
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LogViewer, type LogLine } from "./log-viewer";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const lines: Array<string | LogLine> = [
  "Resolving dependencies",
  { text: "Fetched advisories", level: "success", time: "12:00:01" },
  { text: "left-pad has no provenance", level: "warning" },
  { text: "Trust state drifted", level: "error" },
];

const rows = () =>
  [...screen.getByRole("log").querySelectorAll(".lafke-log__text")].map((node) => node.textContent);
const search = (value: string) =>
  fireEvent.change(screen.getByRole("searchbox", { name: "Search Scan log" }), {
    target: { value },
  });

/** jsdom has no layout, so the log is given a height and content taller than it. */
function measured(height = 300) {
  const size = (name: "scrollHeight" | "clientHeight", value: number) =>
    vi.spyOn(HTMLElement.prototype, name, "get").mockReturnValue(value);
  size("scrollHeight", height);
  size("clientHeight", 100);
}

describe("LogViewer", () => {
  it("shows numbered lines with their time and level", () => {
    render(<LogViewer aria-label="Scan log" lines={lines} startLine={9} />);
    const log = screen.getByRole("log", { name: "Scan log" });
    expect(log.getAttribute("tabindex")).toBe("0");
    expect(rows()).toHaveLength(4);
    expect(log.textContent).toContain("9Resolving dependencies");
    expect(log.textContent).toContain("1012:00:01OKFetched advisories");
  });

  it("filters to the matching lines and marks the match", () => {
    render(<LogViewer aria-label="Scan log" lines={lines} />);
    search("PROVENANCE");
    expect(rows()).toEqual(["left-pad has no provenance"]);
    expect(screen.getByRole("log").querySelector("mark")?.textContent).toBe("provenance");
    expect(screen.getByRole("log").textContent).toContain("3");
    expect(screen.getByText("1 of 4 lines")).toBeTruthy();
    expect(screen.getByRole("log").getAttribute("aria-live")).toBe("off");
    search("error");
    expect(rows()).toEqual(["Trust state drifted"]);
    search("nothing");
    expect(screen.getByText("No lines match “nothing”.")).toBeTruthy();
  });

  it("copies what is shown", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    render(<LogViewer aria-label="Scan log" lines={lines} />);
    search("advisories");
    fireEvent.click(screen.getByRole("button", { name: "Copy Scan log" }));
    await vi.waitFor(() =>
      expect(writeText).toHaveBeenCalledWith("12:00:01 OK Fetched advisories"),
    );
  });

  it("wraps lines on request", () => {
    render(<LogViewer aria-label="Scan log" lines={lines} />);
    const toggle = screen.getByRole("button", { name: "Wrap lines" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Resolving dependencies").className).toContain("whitespace-pre-wrap");
  });

  it("follows new lines until the reader scrolls up", () => {
    measured();
    const { rerender } = render(<LogViewer aria-label="Scan log" lines={lines} />);
    const log = screen.getByRole("log");
    expect(log.scrollTop).toBe(300);
    log.scrollTop = 50;
    fireEvent.scroll(log);
    rerender(<LogViewer aria-label="Scan log" lines={[...lines, "Done"]} />);
    expect(log.scrollTop).toBe(50);
    fireEvent.click(screen.getByRole("button", { name: "Jump to latest" }));
    expect(log.scrollTop).toBe(300);
    expect(document.activeElement).toBe(log);
    expect(screen.queryByRole("button", { name: "Jump to latest" })).toBeNull();
  });

  it("starts at the top when it does not follow", () => {
    measured();
    render(<LogViewer aria-label="Scan log" lines={lines} follow={false} />);
    expect(screen.getByRole("log").scrollTop).toBe(0);
    expect(screen.getByRole("button", { name: "Jump to latest" })).toBeTruthy();
  });

  it("says when there is nothing to show", () => {
    render(<LogViewer aria-label="Scan log" lines={[]} />);
    expect(screen.getByText("No log output yet.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Copy Scan log" })).toHaveProperty("disabled", true);
  });

  it("leaves offscreen rows out of layout only where their size is known", () => {
    const { container } = render(
      <LogViewer
        aria-label="Scan log"
        lines={[
          "short",
          "the widest line of them all",
          "two\nrows",
          "",
          { text: "failed", level: "error" },
        ]}
      />,
    );
    const skipped = () =>
      [...container.querySelectorAll(".lafke-log__line")].map((row) =>
        row.classList.contains("[content-visibility:auto]"),
      );
    expect(skipped()).toEqual([true, false, false, false, false]);
    fireEvent.click(screen.getByRole("button", { name: "Wrap lines" }));
    expect(skipped()).toEqual([false, false, false, false, false]);
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DriftDiff } from "./drift-diff";
import { FindingCard, FindingCardSection, FindingRow, FixCommand } from "./finding-card";
import { ScanProgress } from "./scan-progress";
import { SourceSnippet } from "./source-snippet";
import { VersionChange } from "./version-change";

describe("VersionChange", () => {
  it("gives screen readers one sentence and hides the visible parts from them", () => {
    const { container } = render(<VersionChange from="4.17.20" to="4.17.21" />);
    expect(container.querySelector(".lafke-version__sr")?.textContent).toBe(
      "from 4.17.20 to 4.17.21",
    );
    expect(container.querySelector(".lafke-version__visual")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(container.querySelector(".lafke-version__visual")?.textContent).toBe("4.17.204.17.21");
  });

  it("shows only the fixed version when there is no from", () => {
    const { container } = render(<VersionChange to="4.17.21" />);
    expect(container.querySelector(".lafke-version__sr")?.textContent).toBe("fixed in 4.17.21");
    expect(container.firstElementChild?.getAttribute("data-variant")).toBe("fix");
  });
});

describe("SourceSnippet", () => {
  const code = "a\nb\nc\nd";

  it("numbers the lines from startLine and flags the highlighted ones", () => {
    const { container } = render(<SourceSnippet code={code} startLine={17} highlight={[18, 19]} />);
    const lines = [...container.querySelectorAll(".lafke-snippet__line")];
    expect(lines.map((l) => l.querySelector(".lafke-snippet__number")?.textContent)).toEqual([
      "17",
      "18",
      "19",
      "20",
    ]);
    expect(lines.map((l) => l.hasAttribute("data-highlighted"))).toEqual([
      false,
      true,
      true,
      false,
    ]);
    expect(screen.getByText("(flagged line 18)")).toBeTruthy();
  });

  it("accepts a range and can hide the numbers", () => {
    const { container } = render(
      <SourceSnippet code={code} highlight={[[2, 3]]} lineNumbers={false} />,
    );
    expect(container.querySelector(".lafke-snippet__number")).toBeNull();
    expect(container.querySelectorAll("[data-highlighted]")).toHaveLength(2);
  });
});

describe("FindingRow and FindingCard", () => {
  it("makes a row selectable when it has onClick", () => {
    const onClick = vi.fn();
    render(
      <FindingRow
        title="lodash"
        meta="4.17.20 · Direct"
        severity="high"
        summary="Command injection"
        fixedVersion="4.17.21"
        selected
        onClick={onClick}
      />,
    );
    const row = screen.getByRole("button", { pressed: true });
    expect(row.textContent).toContain("Command injection");
    expect(row.textContent).toContain("fixed in 4.17.21");
    expect(row.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0);
    fireEvent.click(row);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("is a plain block without onClick", () => {
    render(<FindingRow title="lodash" severity="low" summary="x" />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows the severity, reference, content and an external link", () => {
    render(
      <FindingCard
        title="lodash · Command injection"
        severity="high"
        reference="CVE-2021-23337"
        link={{ label: "View security advisory", href: "https://example.com/a" }}
      >
        <FindingCardSection title="Suggested fix">body</FindingCardSection>
      </FindingCard>,
    );
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
      "lodash · Command injection",
    );
    expect(screen.getByText("High")).toBeTruthy();
    expect(screen.getByText("CVE-2021-23337")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 4 }).textContent).toBe("Suggested fix");
    const link = screen.getByRole("link", { name: "View security advisory" });
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("copies the fix command", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<FixCommand command="npm install lodash@4.17.21" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy command" }));
    expect(writeText).toHaveBeenCalledWith("npm install lodash@4.17.21");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
    expect(screen.queryByText("$")).toBeNull();
  });
});

describe("ScanProgress", () => {
  const steps = [
    { label: "Read archive", status: "done" as const },
    { label: "Scan source code", status: "active" as const },
    { label: "Create report" },
  ];

  it("reports the percentage and marks the current step", () => {
    render(
      <ScanProgress title="Analyzing…" detail="9 / 14 source files" value={64} steps={steps} />,
    );
    expect(
      screen.getByRole("progressbar", { name: "Analyzing…" }).getAttribute("aria-valuenow"),
    ).toBe("64");
    expect(screen.getByText("64%")).toBeTruthy();
    expect(screen.getByText("Scan source code").closest("li")?.getAttribute("aria-current")).toBe(
      "step",
    );
    expect(screen.getByText("(done)")).toBeTruthy();
  });

  it("shows no percentage while the total is unknown, and cancels", () => {
    const onCancel = vi.fn();
    render(<ScanProgress title="Analyzing…" steps={steps} onCancel={onCancel} />);
    expect(screen.queryByText(/%/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledOnce();
  });
});

describe("DriftDiff", () => {
  it("lists each artifact with its status and what changed", () => {
    const { container } = render(
      <DriftDiff
        entries={[
          {
            name: "lodash",
            ecosystem: "npm",
            status: "changed",
            changes: [{ field: "version", before: "4.17.20", after: "4.17.21" }],
          },
          { name: "left-pad", status: "added", changes: [{ field: "version", after: "1.3.0" }] },
        ]}
      />,
    );
    expect(screen.getByText("Changed")).toBeTruthy();
    expect(screen.getByText("Added")).toBeTruthy();
    expect(container.querySelectorAll("del")).toHaveLength(1);
    expect(container.querySelectorAll("ins")).toHaveLength(2);
    expect(container.querySelector("del")?.textContent).toContain("4.17.20");
  });

  it("says so when nothing drifted", () => {
    render(<DriftDiff entries={[]} />);
    expect(screen.getByText(/No trust drift/)).toBeTruthy();
  });
});

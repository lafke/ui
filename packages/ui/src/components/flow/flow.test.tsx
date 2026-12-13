import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Flow } from "./flow";

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  vi.unstubAllGlobals();
});

it("connects sequential and parallel steps and dims disabled edges", () => {
  const { container } = render(
    <Flow aria-label="Pipeline">
      <Flow.Node>Start</Flow.Node>
      <Flow.Parallel>
        <Flow.List>
          <Flow.Node>Build</Flow.Node>
          <Flow.Node>Test</Flow.Node>
        </Flow.List>
        <Flow.Node disabled>Audit</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>End</Flow.Node>
    </Flow>,
  );
  expect(screen.getByRole("region", { name: "Pipeline" })).toBeTruthy();
  expect(screen.getByRole("group", { name: "Parallel branches" })).toBeTruthy();
  expect(container.querySelectorAll("path")).toHaveLength(7);
  expect(container.querySelectorAll("path.text-lafke-disabled")).toHaveLength(2);
});

it("keeps custom controls interactive and ignores empty lists", () => {
  const onClick = vi.fn();
  const { container } = render(
    <Flow orientation="vertical" canvas={false}>
      <Flow.Node>
        <Flow.Anchor>Check</Flow.Anchor>
      </Flow.Node>
      <Flow.List />
      <Flow.Node render={<button onClick={onClick}>Run</button>} />
    </Flow>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Run" }));
  expect(onClick).toHaveBeenCalledOnce();
  expect(container.querySelectorAll("path")).toHaveLength(1);
  expect(screen.getByRole("region").getAttribute("data-orientation")).toBe("vertical");
});

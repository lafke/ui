import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "./toast";

function Demo() {
  const toast = useToast();
  return (
    <button type="button" onClick={() => toast.add({ title: "Changes saved", type: "success" })}>
      Save
    </button>
  );
}

it("shows a toast added through useToast", async () => {
  render(
    <ToastProvider>
      <Demo />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(await screen.findByText("Changes saved")).toBeTruthy();
});

it("keeps an error until it is dismissed", () => {
  vi.useFakeTimers();
  function Both() {
    const toast = useToast();
    return (
      <button
        type="button"
        onClick={() => {
          toast.add({ title: "Scan finished", type: "success" });
          toast.add({ title: "Scan failed", type: "error" });
        }}
      >
        Scan
      </button>
    );
  }
  render(
    <ToastProvider>
      <Both />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Scan" }));
  act(() => vi.advanceTimersByTime(60_000));
  expect(screen.queryByText("Scan finished")).toBeNull();
  expect(screen.getAllByText("Scan failed").length).toBeGreaterThan(0);
  vi.useRealTimers();
});

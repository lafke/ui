import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DatePickerField } from "../..";

describe("DatePickerField", () => {
  it("opens a named dialog on the selected day", async () => {
    render(<DatePickerField label="Scan date" defaultValue={new Date(2026, 5, 18)} />);
    fireEvent.click(screen.getByRole("button", { name: "Scan date June 18, 2026" }));
    const dialog = await screen.findByRole("dialog", { name: "Choose date" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    await waitFor(() =>
      expect(document.activeElement?.getAttribute("aria-label")).toMatch(/June 18, 2026/),
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  });
});

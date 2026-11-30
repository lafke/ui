import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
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

import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { FileUpload } from "./file-upload";

const lock = new File(["{}"], "lafke.lock");
const json = new File(["{}"], "sbom.JSON", { type: "application/json" });
const png = new File([""], "logo.png", { type: "image/png" });

it("holds dropped files to accept and multiple, like the file dialog", () => {
  const received = vi.fn();
  const { container } = render(<FileUpload accept=".lock, application/json" onFiles={received} />);
  const zone = container.firstElementChild!;
  fireEvent.drop(zone, { dataTransfer: { files: [png] } });
  expect(received).not.toHaveBeenCalled();
  expect(screen.getByRole("alert").textContent).toContain(".lock, application/json");
  fireEvent.drop(zone, { dataTransfer: { files: [json, lock] } });
  expect(received).toHaveBeenLastCalledWith([json]);
  expect(screen.queryByRole("alert")).toBeNull();
});

it("takes no drop while a file is uploading", () => {
  const received = vi.fn();
  const { container } = render(
    <FileUpload uploading={{ name: "lafke.lock", percent: 10 }} onFiles={received} />,
  );
  fireEvent.drop(container.firstElementChild!, { dataTransfer: { files: [lock] } });
  expect(received).not.toHaveBeenCalled();
});

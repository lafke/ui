import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { DataTable } from "./data-table";

it("leaves the keys and clicks of a control in a row to that control", () => {
  const open = vi.fn();
  const remove = vi.fn();
  render(
    <DataTable
      columns={[
        { key: "name", header: "Name" },
        { key: "action", header: "Action", cell: () => <button onClick={remove}>Remove</button> },
      ]}
      rows={[{ id: "a", name: "lodash" }]}
      getRowId={(row) => row.id}
      onRowClick={open}
    />,
  );
  const button = screen.getByRole("button", { name: "Remove" });
  fireEvent.click(button);
  // Not cancelled, so the browser still presses the button.
  expect(fireEvent.keyDown(button, { key: "Enter" })).toBe(true);
  expect(remove).toHaveBeenCalledOnce();
  expect(open).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("lodash"));
  fireEvent.keyDown(screen.getByText("lodash").closest("tr")!, { key: "Enter" });
  expect(open).toHaveBeenCalledTimes(2);
});

it("is framed unless bordered is turned off", () => {
  const table = (bordered?: boolean) => (
    <DataTable columns={[]} rows={[]} getRowId={() => ""} bordered={bordered} />
  );
  const { container, rerender } = render(table());
  expect(container.firstElementChild!.classList).toContain("rounded-md");
  rerender(table(false));
  expect(container.firstElementChild!.classList).not.toContain("rounded-md");
});

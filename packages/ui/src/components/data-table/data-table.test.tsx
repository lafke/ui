import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { DataTable, type DataTableProps } from "./data-table";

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

const projects = [
  { id: "1", name: "Website" },
  { id: "2", name: "API service" },
];

function checkableTable(props?: Partial<DataTableProps<(typeof projects)[number]>>) {
  return (
    <DataTable
      columns={[{ key: "name", header: "Name" }]}
      rows={projects}
      getRowId={(row) => row.id}
      checkable
      {...props}
    />
  );
}

const box = (name: string) => screen.getByRole("checkbox", { name });
const state = (name: string) => {
  const input = box(name) as HTMLInputElement;
  return input.indeterminate ? "mixed" : String(input.checked);
};

it("checks rows one by one and all at once", () => {
  const onChange = vi.fn();
  render(checkableTable({ onCheckedIdsChange: onChange }));
  expect(state("Select all rows")).toBe("false");

  fireEvent.click(box("Select API service"));
  expect(onChange).toHaveBeenLastCalledWith(["2"]);
  expect(state("Select all rows")).toBe("mixed");

  fireEvent.click(box("Select all rows"));
  expect(onChange).toHaveBeenLastCalledWith(["1", "2"]);
  expect(state("Select Website")).toBe("true");
  expect(state("Select all rows")).toBe("true");

  fireEvent.click(box("Select all rows"));
  expect(onChange).toHaveBeenLastCalledWith([]);
  expect(state("Select API service")).toBe("false");
});

it("keeps the checked ids of rows that are not shown", () => {
  const onChange = vi.fn();
  render(checkableTable({ checkedIds: ["9"], onCheckedIdsChange: onChange }));
  expect(state("Select all rows")).toBe("false");
  fireEvent.click(box("Select all rows"));
  expect(onChange).toHaveBeenLastCalledWith(["9", "1", "2"]);
  // Controlled: nothing changes until the ids do.
  expect(state("Select Website")).toBe("false");
});

it("does not open a row when its checkbox is clicked", () => {
  const open = vi.fn();
  render(checkableTable({ onRowClick: open, getRowLabel: (row) => `project ${row.id}` }));
  fireEvent.click(box("Select project 1"));
  fireEvent.keyDown(box("Select project 1"), { key: " " });
  expect(state("Select project 1")).toBe("true");
  expect(open).not.toHaveBeenCalled();
});

it("cannot check all of an empty table", () => {
  render(checkableTable({ rows: [] }));
  expect((box("Select all rows") as HTMLInputElement).disabled).toBe(true);
});

it("keeps its checkboxes out of a form around it", () => {
  render(<form aria-label="Filter">{checkableTable({ defaultCheckedIds: ["1"] })}</form>);
  expect((box("Select Website") as HTMLInputElement).form).toBeNull();
  fireEvent.reset(screen.getByRole("form"));
  expect(state("Select Website")).toBe("true");
});

it("stays partly checked when a controlled change is not taken", () => {
  render(checkableTable({ checkedIds: ["1"] }));
  fireEvent.click(box("Select all rows"));
  expect(state("Select all rows")).toBe("mixed");
});

import { Badge, DataTable, type DataTableColumn, type SortDirection } from "@lafke/ui";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

type Row = { id: string; project: string; status: string; updated: string };

const rows: Row[] = [
  { id: "1", project: "Website", status: "Healthy", updated: "2 hours ago" },
  { id: "2", project: "API service", status: "Healthy", updated: "2 hours ago" },
  { id: "3", project: "CLI tools", status: "Healthy", updated: "2 hours ago" },
];

const columns: DataTableColumn<Row>[] = [
  { key: "project", header: "Project", sortable: true },
  { key: "status", header: "Status", cell: (row) => <Badge tone="info">{row.status}</Badge> },
  { key: "updated", header: "Updated" },
];

const meta = {
  title: "Data display/Data table",
  component: DataTable<Row>,
  tags: ["autodocs"],
  args: {
    columns,
    rows,
    getRowId: (row: Row) => row.id,
    caption: "Projects",
    bordered: true,
    checkable: false,
  },
  argTypes: {
    bordered: {
      control: "boolean",
      description: "A rounded frame around the table.",
      table: { defaultValue: { summary: "true" } },
    },
    checkable: {
      control: "boolean",
      description: "A column of checkboxes, with one in the header for every row shown.",
      table: { defaultValue: { summary: "false" } },
    },
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 520 }}>{Story()}</div>],
} satisfies Meta<typeof DataTable<Row>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sortable: Story = {
  render: (args) => {
    const [sort, setSort] = useState<{ key: string; direction: SortDirection } | null>({
      key: "project",
      direction: "asc",
    });
    const sorted = [...args.rows].sort((a, b) =>
      sort?.direction === "desc"
        ? b.project.localeCompare(a.project)
        : a.project.localeCompare(b.project),
    );
    return <DataTable<Row> {...args} rows={sorted} sort={sort} onSortChange={setSort} />;
  },
};
export const Selectable: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<string | null>("2");
    return (
      <DataTable<Row> {...args} selectedId={selected} onRowClick={(row) => setSelected(row.id)} />
    );
  },
};
export const Checkable: Story = {
  args: { checkable: true },
  render: (args) => {
    const [checked, setChecked] = useState(["2"]);
    return (
      <>
        <DataTable<Row> {...args} checkedIds={checked} onCheckedIdsChange={setChecked} />
        <p className="m-0 mt-2 text-lafke-muted text-xs tabular-nums" aria-live="polite">
          {checked.length} of {args.rows.length} selected
        </p>
      </>
    );
  },
};
export const Borderless: Story = { args: { bordered: false } };
export const Empty: Story = { args: { rows: [], emptyMessage: "No projects found" } };
export const Loading: Story = { args: { loading: true } };

import { TransferList, type TransferListItem, type TransferListProps } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const items: TransferListItem[] = [
  { value: "npm", label: "npm", description: "package-lock.json" },
  { value: "pnpm", label: "pnpm", description: "pnpm-lock.yaml" },
  { value: "yarn", label: "Yarn", description: "yarn.lock" },
  { value: "cargo", label: "Cargo", description: "Cargo.lock" },
  { value: "go", label: "Go modules", description: "go.sum" },
  { value: "pip", label: "pip", description: "requirements.txt" },
  { value: "bundler", label: "Bundler", description: "Gemfile.lock" },
  { value: "composer", label: "Composer", description: "composer.lock" },
];

const meta = {
  title: "Forms/Transfer list",
  component: TransferList,
  tags: ["autodocs"],
  args: {
    label: "Ecosystems to scan",
    items,
    sourceLabel: "Available",
    targetLabel: "Chosen",
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    sourceLabel: { control: "text" },
    targetLabel: { control: "text" },
    searchable: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<typeof TransferList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Searchable: Story = { args: { searchable: true, defaultValue: ["cargo", "go"] } };
export const LockedItem: Story = {
  args: {
    items: items.map((item) => (item.value === "npm" ? { ...item, disabled: true } : item)),
    defaultValue: ["npm"],
    description: "npm is required by your organization.",
  },
};
export const Invalid: Story = { args: { error: "Choose at least one ecosystem.", required: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: ["pnpm"] } };

function ControlledList(props: TransferListProps) {
  const [value, setValue] = useState<readonly string[]>(["yarn"]);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <TransferList {...props} value={value} onValueChange={setValue} />
      <code className="font-lafke-mono text-lafke-muted text-xs">
        {value.join(", ") || "(none)"}
      </code>
    </div>
  );
}
export const Controlled: Story = { render: (args) => <ControlledList {...args} /> };

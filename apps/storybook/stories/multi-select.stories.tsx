import { MultiSelect } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const ecosystems = ["JavaScript", "Python", "Go", "Rust", "PHP", "Ruby"].map((name) => ({
  value: name.toLowerCase(),
  label: name,
}));

const meta = {
  title: "Forms/Multi-select",
  component: MultiSelect,
  tags: ["autodocs"],
  args: {
    label: "Ecosystems",
    options: ecosystems,
    description: "Visible only to your organization.",
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof MultiSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: ecosystems.slice(0, 2) } };
export const Invalid: Story = {
  args: { defaultValue: ecosystems.slice(0, 2), error: "Please enter a valid value." },
};
export const Disabled: Story = { args: { defaultValue: ecosystems.slice(0, 2), disabled: true } };

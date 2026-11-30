import { Progress } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: { label: "Analyzing project", value: 50, showValue: true, size: "small" },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Zero: Story = { args: { value: 0 } };
export const Half: Story = {};
export const Complete: Story = { args: { value: 100 } };
export const Error: Story = {
  args: { label: "Upload failed", value: 40, error: true, status: "Failed" },
};
export const Indeterminate: Story = { args: { value: null, status: "In progress" } };
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      <Progress {...args} size="small" label="Small (4px)" />
      <Progress {...args} size="medium" label="Medium (6px)" />
      <Progress {...args} size="large" label="Large (8px)" />
    </div>
  ),
};

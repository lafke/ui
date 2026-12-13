import { StatusBadge } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Data display/Status badge",
  component: StatusBadge,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
  args: { status: "running" },
  argTypes: {
    status: { control: "select", options: ["pending", "running", "passed", "failed", "cancelled"] },
    variant: { control: "radio", options: ["subtle", "solid"] },
    children: { control: "text" },
  },
} satisfies Meta<typeof StatusBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Running: Story = {};
export const Pending: Story = { args: { status: "pending" } };
export const Passed: Story = { args: { status: "passed" } };
export const Failed: Story = { args: { status: "failed" } };
export const Cancelled: Story = { args: { status: "cancelled" } };
export const Solid: Story = { args: { status: "passed", variant: "solid" } };

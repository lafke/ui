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
export const Default: Story = {};

export const Statuses: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: 12 }}>
      {(["pending", "running", "passed", "failed", "cancelled"] as const).flatMap((status) =>
        (["subtle", "solid"] as const).map((variant) => (
          <StatusBadge key={status + variant} status={status} variant={variant} />
        )),
      )}
    </div>
  ),
};

export const FixedWidth: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, width: 128 }}>
      <StatusBadge status="pending" />
      <StatusBadge status="running" />
      <StatusBadge status="failed" variant="solid" />
    </div>
  ),
};

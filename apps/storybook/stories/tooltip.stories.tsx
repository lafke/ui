import { Button, Tooltip } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: {
    content: "Copy report to clipboard",
    children: <Button tone="secondary">Hover me</Button>,
  },
  decorators: [(Story) => <div style={{ padding: 64 }}>{Story()}</div>],
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = { args: { defaultOpen: true } };
export const Light: Story = { args: { tone: "light", defaultOpen: true } };
export const Bottom: Story = { args: { side: "bottom", defaultOpen: true } };
export const Left: Story = { args: { side: "left", defaultOpen: true } };
export const Right: Story = { args: { side: "right", defaultOpen: true } };

import { IconButton } from "@lafke/ui";
import { Plus } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Actions/Icon button",
  component: IconButton,
  tags: ["autodocs"],
  args: { "aria-label": "Add", children: <Plus size={16} /> },
  argTypes: {
    tone: { control: "inline-radio", options: ["primary", "secondary"] },
    size: { control: "inline-radio", options: ["small", "medium"] },
  },
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { tone: "secondary" } };
export const Small: Story = { args: { size: "small" } };
export const Disabled: Story = { args: { disabled: true } };

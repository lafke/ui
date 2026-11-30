import { ToggleButton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Actions/Toggle button",
  component: ToggleButton,
  tags: ["autodocs"],
  args: { children: "B", "aria-label": "Bold" },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultPressed: true } };
export const Disabled: Story = { args: { disabled: true } };

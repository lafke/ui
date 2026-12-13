import { Calendar } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  args: { defaultMonth: new Date(2026, 5, 1) },
} satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = { args: { mode: "single", defaultValue: new Date(2026, 5, 18) } };
export const Range: Story = {
  args: { mode: "range", defaultValue: { from: new Date(2026, 5, 15), to: new Date(2026, 5, 20) } },
};
export const AcrossWeeks: Story = {
  args: { mode: "range", defaultValue: { from: new Date(2026, 5, 12), to: new Date(2026, 5, 23) } },
};
export const None: Story = { args: { mode: "none" } };

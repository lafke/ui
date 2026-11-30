import { Timeline } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Timeline",
  component: Timeline,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 400 }}>{Story()}</div>],
} satisfies Meta<typeof Timeline>;
export default meta;
type Story = StoryObj<typeof meta>;

const first = [
  { title: "Files uploaded", time: "09:30 AM" },
  { title: "Analysis started", time: "09:31 AM" },
];

export const Complete: Story = {
  args: { items: [...first, { title: "Report generated", time: "09:32 AM" }] },
};
export const InProgress: Story = {
  args: { items: [...first, { title: "Report generated", time: "09:32 AM", status: "current" }] },
};
export const Error: Story = {
  args: { items: [...first, { title: "Analysis failed", time: "09:32 AM", status: "error" }] },
};

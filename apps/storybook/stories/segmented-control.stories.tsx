import { SegmentedControl } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Segmented control",
  component: SegmentedControl,
  tags: ["autodocs"],
  args: {
    "aria-label": "View",
    options: [
      { value: "overview", label: "Overview" },
      { value: "dependencies", label: "Dependencies" },
      { value: "code", label: "Code" },
    ],
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Second: Story = { args: { defaultValue: "dependencies" } };
export const Disabled: Story = { args: { disabled: true } };

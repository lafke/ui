import { NumberInput } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Number input",
  component: NumberInput,
  tags: ["autodocs"],
  args: {
    label: "Scan interval",
    description: "Hours between automatic scans.",
    defaultValue: 24,
    min: 1,
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof NumberInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: "Please enter a valid value." } };
export const Disabled: Story = { args: { disabled: true } };

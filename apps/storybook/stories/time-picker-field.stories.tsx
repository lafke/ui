import { TimePickerField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Time picker field",
  component: TimePickerField,
  tags: ["autodocs"],
  args: { label: "Scan time", description: "Local time." },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof TimePickerField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "09:30" } };
export const Invalid: Story = {
  args: { defaultValue: "09:30", error: "Please enter a valid value." },
};
export const Disabled: Story = { args: { defaultValue: "09:30", disabled: true } };

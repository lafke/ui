import { DatePickerField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Date picker field",
  component: DatePickerField,
  tags: ["autodocs"],
  args: { label: "Scan date", description: "Visible only to your organization." },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof DatePickerField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: new Date(2026, 5, 18) } };
export const Invalid: Story = { args: { error: "Please choose a date." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: new Date(2026, 5, 18) } };

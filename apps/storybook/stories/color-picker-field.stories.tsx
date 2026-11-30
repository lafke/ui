import { ColorPickerField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Color picker field",
  component: ColorPickerField,
  tags: ["autodocs"],
  args: { label: "Accent color", description: "Visible only to your organization." },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof ColorPickerField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: "Please enter a valid value." } };
export const Disabled: Story = { args: { disabled: true } };

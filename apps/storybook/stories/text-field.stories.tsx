import { TextField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Text field",
  component: TextField,
  tags: ["autodocs"],
  args: {
    label: "Project name",
    placeholder: "Enter project name…",
    description: "Visible only to your organization.",
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof TextField>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "Lafke" } };
export const Invalid: Story = {
  args: { defaultValue: "Lafke", error: "Please enter a valid value." },
};
export const Disabled: Story = { args: { defaultValue: "Lafke", disabled: true } };

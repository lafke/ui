import { Select } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "Default branch",
    placeholder: "Choose a branch",
    description: "Visible only to your organization.",
    options: [
      { value: "main", label: "main" },
      { value: "develop", label: "develop" },
      { value: "release", label: "release" },
    ],
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Select>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "main" } };
export const Invalid: Story = {
  args: { defaultValue: "main", error: "Please enter a valid value." },
};
export const Disabled: Story = { args: { defaultValue: "main", disabled: true } };

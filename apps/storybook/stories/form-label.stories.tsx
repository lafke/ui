import { FormLabel } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Form label",
  component: FormLabel,
  tags: ["autodocs"],
  args: { children: "Project name" },
} satisfies Meta<typeof FormLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Optional: Story = { args: { optional: true } };
export const Required: Story = {
  args: { required: true, description: "A descriptive name helps your team." },
};
export const Invalid: Story = { args: { error: "Project name is required." } };
export const Disabled: Story = {
  args: { disabled: true, description: "A descriptive name helps your team." },
};

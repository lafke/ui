import { TagInput } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Tag input",
  component: TagInput,
  tags: ["autodocs"],
  args: { label: "Tags", description: "Press Enter or comma to add a tag." },
  argTypes: {
    value: { control: "object" },
    defaultValue: { control: "object" },
    onValueChange: { action: "valueChange" },
    removeLabel: { control: false },
    placeholder: { control: "text" },
    name: { control: "text" },
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    id: { control: "text" },
    className: { control: "text" },
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof TagInput>;
export default meta;
type Story = StoryObj<typeof meta>;

const tags = ["frontend", "production"];
export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: tags } };
export const Wrapped: Story = {
  args: { defaultValue: [...tags, "dependencies", "security", "release-candidate"] },
};
export const Invalid: Story = {
  args: { defaultValue: ["unknown"], error: "Enter a valid project tag." },
};
export const Disabled: Story = { args: { defaultValue: tags, disabled: true } };

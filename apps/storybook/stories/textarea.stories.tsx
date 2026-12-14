import { Textarea } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    label: "Description",
    placeholder: "Describe this project…",
    description: "Add a short description for your team.",
    resizable: true,
  },
  argTypes: {
    resizable: {
      control: "boolean",
      description: "Whether the reader can drag it taller.",
      table: { defaultValue: { summary: "true" } },
    },
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = {
  args: {
    defaultValue: "Security checks for every commit.\nKeep dependency decisions in one place.",
  },
};
export const NotResizable: Story = { args: { resizable: false } };
export const Invalid: Story = { args: { defaultValue: "x", error: "Please enter a valid value." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "Locked while scanning." } };

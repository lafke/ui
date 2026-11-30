import { KeyboardKey } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Keyboard key",
  component: KeyboardKey,
  tags: ["autodocs"],
  args: { children: "K", size: "medium", bordered: true },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    bordered: { control: "boolean" },
  },
} satisfies Meta<typeof KeyboardKey>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = { args: { children: "K" } };
export const Shortcut: Story = { args: { children: "⌘ K" } };
export const Wide: Story = { args: { children: "Enter" } };
export const Borderless: Story = { args: { children: "Enter", bordered: false } };
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <KeyboardKey {...args} size="small" />
      <KeyboardKey {...args} size="medium" />
      <KeyboardKey {...args} size="large" />
    </div>
  ),
};

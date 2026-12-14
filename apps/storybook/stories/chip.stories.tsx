import { Chip } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Chip",
  component: Chip,
  tags: ["autodocs"],
  args: { children: "JavaScript", pill: false },
  argTypes: {
    pill: {
      control: "boolean",
      description: "Rounds the ends all the way.",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Removable: Story = { args: { onRemove: () => {} } };
export const Disabled: Story = { args: { disabled: true } };
export const Pill: Story = { args: { pill: true } };
export const PillSelected: Story = { args: { pill: true, selected: true } };
export const PillRemovable: Story = { args: { pill: true, onRemove: () => {} } };

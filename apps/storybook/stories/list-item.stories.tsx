import { ListItem } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/List item",
  component: ListItem,
  tags: ["autodocs"],
  args: {
    title: "Lafke website",
    description: "Last scanned 5 minutes ago",
    leading: "Lafke website",
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof ListItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };

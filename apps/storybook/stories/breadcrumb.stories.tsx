import { Breadcrumb } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  args: { items: [{ label: "Projects" }, { label: "Website" }, { label: "Settings" }] },
} satisfies Meta<typeof Breadcrumb>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Collapsed: Story = {
  args: {
    maxItems: 3,
    items: [{ label: "Projects" }, { label: "Website" }, { label: "Tools" }, { label: "Settings" }],
  },
};
export const LongPath: Story = {
  args: {
    items: [{ label: "Home" }, { label: "Projects" }, { label: "Website" }, { label: "Settings" }],
  },
};

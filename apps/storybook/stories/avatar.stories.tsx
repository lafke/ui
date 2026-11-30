import { Avatar, AvatarGroup } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Aki Kato" },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Avatar {...args} size="small" />
      <Avatar {...args} size="medium" />
      <Avatar {...args} size="large" />
    </div>
  ),
};
export const Status: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16 }}>
      <Avatar {...args} size="large" status="online" />
      <Avatar {...args} size="large" status="away" />
      <Avatar {...args} size="large" status="offline" />
    </div>
  ),
};
export const Group: Story = {
  render: () => <AvatarGroup names={["Aki Kato", "Yuki Mori", "Ren Noda"]} />,
};
export const GroupOverflow: Story = {
  render: () => (
    <AvatarGroup names={["Aki Kato", "Yuki Mori", "Ren Noda", "Sora Ito", "Mio Abe"]} />
  ),
};

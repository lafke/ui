import { Button, Popover, PopoverClose, Switch } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Popover",
  component: Popover,
  tags: ["autodocs"],
  args: { trigger: <Button tone="secondary">Open popover</Button> },
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Information: Story = {
  args: {
    title: "Dependency trust",
    description: "Record your decision to keep the project secure.",
  },
};
export const Actions: Story = {
  args: {
    title: "Quick actions",
    description: "Choose what to do with this report.",
    children: (
      <div style={{ display: "flex", gap: 8 }}>
        <PopoverClose render={<Button size="small" tone="secondary" />}>Dismiss</PopoverClose>
        <PopoverClose render={<Button size="small" />}>View report</PopoverClose>
      </div>
    ),
  },
};
export const Settings: Story = {
  args: {
    title: "Scan preferences",
    description: "Choose which checks run on every scan.",
    children: <Switch label="Scan on every commit" defaultChecked />,
  },
};

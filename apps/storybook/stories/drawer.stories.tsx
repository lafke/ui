import { Button, Drawer, DrawerClose, Select } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  args: {
    title: "Project settings",
    description: "Manage how Lafke analyzes this project.",
    trigger: <Button tone="secondary">Open drawer</Button>,
    children: (
      <Select
        label="Default branch"
        description="Changes apply to new scans only."
        defaultValue="main"
        options={[
          { value: "main", label: "main" },
          { value: "develop", label: "develop" },
        ]}
      />
    ),
    actions: (
      <>
        <DrawerClose render={<Button tone="secondary" />}>Cancel</DrawerClose>
        <DrawerClose render={<Button />}>Save changes</DrawerClose>
      </>
    ),
  },
} satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Right: Story = {};
export const Left: Story = { args: { side: "left" } };
export const Bottom: Story = { args: { side: "bottom" } };

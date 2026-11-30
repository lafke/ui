import { Button, DropdownMenu, MenuCheckboxItem, MenuItem, MenuSeparator } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Dropdown menu",
  component: DropdownMenu,
  tags: ["autodocs"],
  args: { trigger: <Button tone="secondary">Open menu</Button>, children: null },
} satisfies Meta<typeof DropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Actions: Story = {
  render: () => (
    <DropdownMenu
      trigger={<Button tone="secondary">Project actions</Button>}
      label="Project actions"
      footer="Keyboard navigation supported"
    >
      <MenuItem>Open project</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuItem shortcut="⌘,">Project settings</MenuItem>
      <MenuItem submenu>More</MenuItem>
      <MenuItem disabled>Archive</MenuItem>
      <MenuSeparator />
      <MenuItem danger>Delete project</MenuItem>
    </DropdownMenu>
  ),
};
export const Selection: Story = {
  render: () => (
    <DropdownMenu
      trigger={<Button tone="secondary">Switch workspace</Button>}
      label="Switch workspace"
    >
      <MenuCheckboxItem defaultChecked>Personal workspace</MenuCheckboxItem>
      <MenuCheckboxItem>Lafke organization</MenuCheckboxItem>
      <MenuSeparator />
      <MenuItem>Create workspace</MenuItem>
    </DropdownMenu>
  ),
};

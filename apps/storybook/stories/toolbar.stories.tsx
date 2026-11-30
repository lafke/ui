import { Toolbar, ToolbarButton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Toolbar",
  component: Toolbar,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Toolbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Toolbar title="All projects" aria-label="Project actions">
      <ToolbarButton>Filter</ToolbarButton>
      <ToolbarButton>Sort</ToolbarButton>
    </Toolbar>
  ),
};
export const Selection: Story = {
  render: () => (
    <Toolbar selection title="3 items selected" aria-label="Selection actions">
      <ToolbarButton>Export</ToolbarButton>
      <ToolbarButton danger>Delete</ToolbarButton>
    </Toolbar>
  ),
};

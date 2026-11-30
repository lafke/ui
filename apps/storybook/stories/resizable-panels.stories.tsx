import { ResizablePanels } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Resizable panels",
  component: ResizablePanels,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof ResizablePanels>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { first: "Sidebar", second: "Main panel", defaultSize: 30 },
};
export const Vertical: Story = {
  args: { orientation: "vertical", first: "Top panel", second: "Bottom panel", defaultSize: 50 },
};

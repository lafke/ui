import { Sidebar } from "@lafke/ui";
import { LayoutDashboard, Boxes, ShieldAlert, Settings } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    heading: "Workspace",
    current: "#projects",
    items: [
      { label: "Overview", href: "#overview", icon: LayoutDashboard },
      { label: "Projects", href: "#projects", icon: Boxes },
      { label: "Findings", href: "#findings", icon: ShieldAlert },
      { label: "Settings", href: "#settings", icon: Settings, disabled: true },
    ],
  },
  argTypes: {
    items: { control: false },
    heading: { control: "text" },
    label: { control: "text" },
    current: { control: "text" },
    collapsed: { control: "boolean" },
    defaultCollapsed: { control: "boolean" },
    collapsible: { control: "boolean" },
    onNavigate: { action: "navigate" },
    onCollapsedChange: { action: "collapse" },
  },
} satisfies Meta<typeof Sidebar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Collapsed: Story = { args: { defaultCollapsed: true } };
export const Fixed: Story = { args: { collapsible: false } };

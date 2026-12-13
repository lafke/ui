import { AppShell, Button, DescriptionList, StatusBadge, SeverityBar } from "@lafke/ui";
import { LayoutDashboard, Boxes, ShieldAlert, Settings } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Layout/App shell",
  component: AppShell,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 1080 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    header: "Overview",
    actions: <Button size="small">Run scan</Button>,
    navigation: {
      heading: "Workspace",
      label: "Workspace",
      current: "#overview",
      items: [
        { label: "Overview", href: "#overview", icon: LayoutDashboard },
        { label: "Projects", href: "#projects", icon: Boxes },
        { label: "Findings", href: "#findings", icon: ShieldAlert },
        { label: "Settings", href: "#settings", icon: Settings },
      ],
    },
    children: (
      <DescriptionList
        items={[
          { term: "Repository", value: "lafke/ui" },
          { term: "Latest scan", value: <StatusBadge status="passed" /> },
          { term: "Findings", value: <SeverityBar counts={{ high: 2, moderate: 4, low: 11 }} /> },
        ]}
      />
    ),
  },
  argTypes: {
    navigation: { control: false },
    header: { control: "text" },
    actions: { control: false },
    children: { control: false },
    menuLabel: { control: "text" },
  },
} satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithoutActions: Story = { args: { actions: null } };

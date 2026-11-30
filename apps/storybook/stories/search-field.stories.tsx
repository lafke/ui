import { SearchField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Search field",
  component: SearchField,
  tags: ["autodocs"],
  args: {
    "aria-label": "Search documentation",
    placeholder: "Search documentation",
    shortcut: "/",
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const commands = [
  { id: "create", label: "Create project" },
  { id: "docs", label: "Open documentation", keywords: ["help"] },
  { id: "settings", label: "Workspace settings" },
  { id: "report", label: "View latest report" },
];

/** Clicking the field, or pressing the hotkey, opens a command palette. */
export const OpensCommandPalette: Story = {
  args: {
    "aria-label": "Search documentation",
    placeholder: "Search documentation…",
    // The hint comes from the palette hotkey, so it reads "⌘ K" on a Mac and "Ctrl K" elsewhere.
    shortcut: undefined,
    palette: { commands, hotkey: "mod+k" },
  },
};

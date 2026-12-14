import { Button, CommandPalette, KeyboardKey, formatHotkey } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const commands = [
  { id: "create", label: "Create project" },
  { id: "docs", label: "Open documentation", keywords: ["help"] },
  { id: "settings", label: "Workspace settings" },
  { id: "report", label: "View latest report" },
];

const meta = {
  title: "Overlay/Command palette",
  component: CommandPalette,
  tags: ["autodocs"],
  args: { commands, trigger: <Button tone="secondary">Open palette</Button> },
  argTypes: {
    hotkey: {
      control: "text",
      description:
        'Opens and closes the palette from anywhere. "mod+k" is Cmd+K on a Mac and Ctrl+K elsewhere.',
    },
  },
} satisfies Meta<typeof CommandPalette>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Results: Story = {};
export const Empty: Story = { args: { commands: [] } };

/** Press Cmd+K (Ctrl+K on Windows and Linux) anywhere on the page. */
export const WithHotkey: Story = {
  args: { hotkey: "mod+k" },
  render: (args) => (
    <div style={{ display: "grid", gap: 12, width: 320, fontFamily: "var(--lafke-font-sans)" }}>
      <CommandPalette {...args} trigger={undefined} />
      <p className="m-0 text-lafke-muted text-xs">
        Press <KeyboardKey>{formatHotkey("mod+k")}</KeyboardKey> to open the palette.
      </p>
    </div>
  ),
};

const articles = [
  {
    id: "trust-model",
    label: "Trust model",
    description: "How dependency trust is recorded and verified.",
  },
  {
    id: "record",
    label: "Record trust decisions",
    description: "Approve a dependency once and keep the decision in lafke.lock.",
  },
  {
    id: "drift",
    label: "Check for drift",
    description: "Fail CI when a dependency changes after it was approved.",
  },
  {
    id: "privacy",
    label: "Privacy",
    description: "Analysis runs locally and your source code is never uploaded.",
  },
];

/** A command with a `description` is a search result: two lines, with an icon and the hint to open. */
export const SearchResults: Story = {
  args: { commands: articles, placeholder: "Search documentation…" },
};

export const SearchResultsNoMatch: Story = {
  args: { commands: [], placeholder: "Search documentation…" },
};

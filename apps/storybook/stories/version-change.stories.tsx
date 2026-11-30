import { VersionChange } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Security/Version change",
  component: VersionChange,
  tags: ["autodocs"],
  args: { to: "4.17.21" },
} satisfies Meta<typeof VersionChange>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An update: the version now, and the one to move to. */
export const Update: Story = { args: { from: "4.17.20", to: "4.17.21" } };

/** The first fixed version of a finding, with a down arrow. */
export const FixedIn: Story = {};

import { CodeBlock } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Code block",
  component: CodeBlock,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<typeof CodeBlock>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Shell: Story = {
  args: {
    language: "Shell",
    code: "# Install the CLI\ncurl -fsSL https://lafke.sh/install | sh\n\n# Scan the current project\nlafke scan .",
  },
};
export const SingleCommand: Story = { args: { inline: true, code: "npm install lodash@4.17.21" } };
export const CustomLabels: Story = {
  args: { language: "Shell", code: "npm test", copyLabel: "Copy snippet", copiedLabel: "Done" },
};

import { DiffViewer } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const before = `module example.com/app

go 1.24

require (
	example.com/audit v0.2.0
	example.com/auth v1.4.0
	example.com/cache v1.0.3
	example.com/cli v2.1.0
	example.com/config v0.9.2
	example.com/crypto v1.6.1
	example.com/events v0.4.0
	example.com/feature v0.1.0
	example.com/graph v1.0.0
	example.com/http v2.4.0
	example.com/log v1.1.0
	example.com/metrics v0.3.1
	example.com/queue v1.8.0
	example.com/router v3.0.1
	example.com/store v1.2.3
)

// Kept until the next release.
replace example.com/log => ./third_party/log
`;

const after = before
  .replace("go 1.24", "go 1.25")
  .replace("example.com/http v2.4.0", "example.com/http v2.4.2")
  .replace("\n// Kept until the next release.\nreplace example.com/log => ./third_party/log\n", "");

const meta = {
  title: "Data display/Diff viewer",
  component: DiffViewer,
  tags: ["autodocs"],
  args: { "aria-label": "Changes to go.mod", filename: "go.mod", before, after },
  argTypes: {
    view: { control: "inline-radio", options: ["unified", "split"] },
    context: { control: "number" },
    maxHeight: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 800 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DiffViewer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Unified: Story = {};
export const Split: Story = { args: { defaultView: "split" } };
export const AllLines: Story = { args: { context: Infinity } };
export const NewFile: Story = {
  args: {
    filename: "lafke.policy.yaml",
    before: "",
    after: "version: 1\nrequire:\n  provenance: true\n",
  },
};
export const Unchanged: Story = { args: { after: before } };

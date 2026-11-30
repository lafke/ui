import { DriftDiff } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Security/Drift diff",
  component: DriftDiff,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 720 }}>{Story()}</div>],
} satisfies Meta<typeof DriftDiff>;
export default meta;
type Story = StoryObj<typeof meta>;

/** What `lafke verify` found: the lockfile and the current tree disagree. */
export const Drift: Story = {
  args: {
    entries: [
      {
        name: "lodash",
        ecosystem: "npm",
        status: "changed",
        changes: [
          { field: "version", before: "4.17.20", after: "4.17.21" },
          {
            field: "digest",
            before: "sha512:e85973b9b4cb646dc9d9afcd5420…",
            after: "sha512:7c1b30fa4b5e8d2f0a4e3b19c0d4…",
          },
          { field: "trust.status", before: "trusted", after: "review" },
        ],
      },
      {
        name: "left-pad",
        ecosystem: "npm",
        status: "added",
        changes: [
          { field: "version", after: "1.3.0" },
          { field: "source.registry", after: "https://registry.npmjs.org" },
        ],
      },
      {
        name: "request",
        ecosystem: "npm",
        status: "removed",
        changes: [{ field: "version", before: "2.88.2" }],
      },
    ],
  },
};

/** The source moved while the name, version and digest stayed the same: still drift. */
export const SourceChanged: Story = {
  args: {
    entries: [
      {
        name: "ms",
        ecosystem: "npm",
        status: "changed",
        changes: [
          {
            field: "source.registry",
            before: "https://registry.npmjs.org",
            after: "https://registry.example.com",
          },
        ],
      },
    ],
  },
};

export const NoDrift: Story = { args: { entries: [] } };

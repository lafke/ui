import { ScanProgress } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Security/Scan progress",
  component: ScanProgress,
  tags: ["autodocs"],
  args: {
    title: "Analyzing…",
    detail: "9 / 14 source files",
    value: 64,
    steps: [
      { label: "Read archive", status: "done" },
      { label: "Scan dependencies", status: "done" },
      { label: "Scan source code (SAST)", status: "active" },
      { label: "Create report", status: "pending" },
    ],
    onCancel: () => {},
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<typeof ScanProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Running: Story = {};

export const Starting: Story = {
  args: {
    detail: "Reading the archive",
    value: undefined,
    steps: [
      { label: "Read archive", status: "active" },
      { label: "Scan dependencies" },
      { label: "Scan source code (SAST)" },
      { label: "Create report" },
    ],
  },
};

export const Failed: Story = {
  args: {
    title: "Analysis failed",
    detail: "The archive could not be read",
    value: 12,
    steps: [
      { label: "Read archive", status: "error" },
      { label: "Scan dependencies" },
      { label: "Scan source code (SAST)" },
      { label: "Create report" },
    ],
    onCancel: undefined,
  },
};

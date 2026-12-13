import { Flow, Button } from "@lafke/ui";
import { GitBranch, ShieldCheck, Package, FileCheck } from "lucide-react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Flow",
  component: Flow,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
    align: "center",
    canvas: true,
    "aria-label": "Release workflow",
  },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    align: { control: "inline-radio", options: ["start", "center"] },
    canvas: { control: "boolean" },
    padding: { control: "object" },
    children: { control: false },
    onOverflowChange: { action: "overflowChange" },
    className: { control: "text" },
    "aria-label": { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 840 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Flow>;
export default meta;
type Story = StoryObj<typeof meta>;
const source = (
  <Flow.Node>
    <GitBranch size={16} />
    Source
  </Flow.Node>
);
const release = (
  <Flow.Node className="bg-lafke-primary text-lafke-on-primary border-lafke-primary">
    <ShieldCheck size={16} />
    Release
  </Flow.Node>
);
const checks = (
  <Flow.Parallel>
    <Flow.Node>Tests</Flow.Node>
    <Flow.Node>Security scan</Flow.Node>
    <Flow.Node>License review</Flow.Node>
  </Flow.Parallel>
);
const pipeline = (
  <>
    {source}
    {checks}
    {release}
  </>
);
export const Sequential: Story = {
  args: {
    children: (
      <>
        {source}
        <Flow.Node>
          <Package size={16} />
          Build
        </Flow.Node>
        {release}
      </>
    ),
  },
};
export const Parallel: Story = { args: { children: pipeline } };
export const Vertical: Story = { args: { orientation: "vertical", children: pipeline } };
export const Nested: Story = {
  args: {
    children: (
      <>
        {source}
        <Flow.Parallel align="end">
          <Flow.List>
            <Flow.Node>Build</Flow.Node>
            <Flow.Parallel>
              <Flow.Node>Linux</Flow.Node>
              <Flow.Node>macOS</Flow.Node>
            </Flow.Parallel>
          </Flow.List>
          <Flow.Node disabled>Manual review</Flow.Node>
        </Flow.Parallel>
        {release}
      </>
    ),
  },
};
export const Custom: Story = {
  args: {
    children: (
      <>
        {source}
        <Flow.Node className="items-start">
          <span className="lafke-review-icon inline-flex h-5 items-center">
            <FileCheck size={16} />
          </span>
          <div className="lafke-review-label flex flex-col gap-0.5">
            <span>Review</span>
            <span className="lafke-review-status text-lafke-muted text-xs font-normal">
              Approved
            </span>
          </div>
        </Flow.Node>
        <Flow.Node render={<Button>Deploy</Button>} />
      </>
    ),
  },
};
export const Panning: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    className: "rounded-md border border-solid border-lafke-line",
    children: (
      <>
        {source}
        <Flow.Node>Install</Flow.Node>
        <Flow.Node>Build</Flow.Node>
        {checks}
        {release}
      </>
    ),
  },
};

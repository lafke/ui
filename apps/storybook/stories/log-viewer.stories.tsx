import { Button, LogViewer, type LogLine } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";

const scan: LogLine[] = [
  { time: "12:04:31", level: "info", text: "lafke verify --offline" },
  { time: "12:04:31", level: "debug", text: "reading lafke.lock (214 entries)" },
  { time: "12:04:32", level: "success", text: "go modules match the recorded trust state" },
  { time: "12:04:32", level: "info", text: "checking npm dependencies" },
  { time: "12:04:33", level: "warning", text: "left-pad@1.3.0 is published without provenance" },
  {
    time: "12:04:33",
    level: "error",
    text: "drift: example-http@2.4.1 changed its publisher since it was trusted; review the release before accepting it",
  },
  { time: "12:04:34", level: "info", text: "checking advisories" },
  { time: "12:04:35", level: "success", text: "no known vulnerabilities" },
  { time: "12:04:35", level: "error", text: "verification failed: 1 dependency drifted" },
];

const meta = {
  title: "Data display/Log viewer",
  component: LogViewer,
  tags: ["autodocs"],
  args: { "aria-label": "Scan log", lines: scan },
  argTypes: {
    lineNumbers: { control: "boolean" },
    follow: { control: "boolean" },
    defaultWrap: { control: "boolean" },
    maxHeight: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 720 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LogViewer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Plain output, such as the text of a CI step. */
export const Plain: Story = {
  args: { lines: scan.map((line) => line.text) },
};
export const Wrapped: Story = { args: { defaultWrap: true } };
export const Empty: Story = { args: { lines: [] } };
/** Scroll up while lines arrive: the log stays where you are. */
export const Streaming: Story = {
  args: { maxHeight: 240 },
  render: function Render(args) {
    const [count, setCount] = useState(6);
    const [running, setRunning] = useState(true);
    useEffect(() => {
      if (!running || count >= 200) return;
      const timer = window.setTimeout(() => setCount(count + 1), 600);
      return () => window.clearTimeout(timer);
    }, [count, running]);
    const lines = Array.from({ length: count }, (_, index) => scan[index % scan.length]!);
    return (
      <div className="flex flex-col items-start gap-3">
        <LogViewer {...args} lines={lines} />
        <Button tone="secondary" onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Resume"}
        </Button>
      </div>
    );
  },
};

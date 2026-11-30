import { Alert } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Alert>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Info: Story = {
  args: {
    tone: "info",
    title: "Local analysis only",
    children: "Your source code stays on this device.",
  },
};
export const Success: Story = {
  args: {
    tone: "success",
    title: "Scan completed",
    children: "No new security issues were detected.",
  },
};
export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Review required",
    children: "Some dependencies need a trust decision.",
  },
};
export const Error: Story = {
  args: {
    tone: "error",
    title: "Scan failed",
    children: "Check your file and try again.",
    onDismiss: () => {},
  },
};

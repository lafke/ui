import { AlertDialog, Button } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Alert dialog",
  component: AlertDialog,
  tags: ["autodocs"],
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Leave without saving?",
    description: "Your unsaved changes will be lost. You can return to keep editing.",
    confirmLabel: "Leave page",
    trigger: <Button tone="secondary">Leave page…</Button>,
  },
};
export const Danger: Story = {
  args: {
    tone: "danger",
    title: "Revoke access?",
    description: "This member will lose access to your workspace immediately.",
    confirmLabel: "Revoke access",
    trigger: <Button tone="danger">Revoke access…</Button>,
  },
};

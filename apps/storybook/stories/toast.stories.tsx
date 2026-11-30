import { Button, ToastProvider, useToast } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

function Demo() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button
        tone="secondary"
        onClick={() =>
          toast.add({ title: "A new report is ready", description: "Just now", type: "info" })
        }
      >
        Info
      </Button>
      <Button
        tone="secondary"
        onClick={() =>
          toast.add({ title: "Changes saved", description: "Just now", type: "success" })
        }
      >
        Success
      </Button>
      <Button
        tone="secondary"
        onClick={() =>
          toast.add({ title: "Connection unstable", description: "Just now", type: "warning" })
        }
      >
        Warning
      </Button>
      <Button
        tone="secondary"
        onClick={() =>
          toast.add({ title: "Could not save changes", description: "Just now", type: "error" })
        }
      >
        Error
      </Button>
      <Button
        tone="secondary"
        onClick={() =>
          toast.add({
            title: "Project archived",
            description: "You can undo this action.",
            type: "success",
            actionProps: { children: "Undo" },
          })
        }
      >
        With action
      </Button>
    </div>
  );
}

const meta = {
  title: "Feedback/Toast",
  component: ToastProvider,
  tags: ["autodocs"],
} satisfies Meta<typeof ToastProvider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: <Demo /> },
};

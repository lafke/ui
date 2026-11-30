import { Button, EmptyState } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Feedback/Empty state",
  component: EmptyState,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof EmptyState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NoData: Story = {
  args: {
    title: "No projects yet",
    description: "Create a project to start your first scan.",
    action: <Button>Create project</Button>,
  },
};
export const NoResults: Story = {
  args: {
    title: "No matching results",
    description: "Try another search or clear your filters.",
    action: <Button>Clear filters</Button>,
  },
};
export const Error: Story = {
  args: {
    tone: "error",
    title: "Unable to load projects",
    description: "Check your connection and try again.",
    action: <Button>Try again</Button>,
  },
};

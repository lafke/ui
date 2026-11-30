import { Skeleton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Skeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = { args: { type: "text" } };
export const Card: Story = { args: { type: "card" } };
export const Table: Story = { args: { type: "table" } };

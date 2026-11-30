import { Banner } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Feedback/Banner",
  component: Banner,
  tags: ["autodocs"],
  args: {
    title: "A new version is available.",
    action: <a href="#">Learn more</a>,
    onDismiss: () => {},
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};
export const Success: Story = { args: { tone: "success", title: "Your workspace is up to date." } };
export const Warning: Story = { args: { tone: "warning", title: "Your trial ends in 3 days." } };
export const Error: Story = {
  args: { tone: "error", title: "Service is temporarily unavailable." },
};

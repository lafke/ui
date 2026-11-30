import { Statistic } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Statistic",
  component: Statistic,
  tags: ["autodocs"],
  args: { label: "Security score", value: "94", caption: "Compared with previous scan" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 280 }}>{Story()}</div>],
} satisfies Meta<typeof Statistic>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Up: Story = { args: { trend: "up", change: "12%" } };
export const Down: Story = { args: { trend: "down", change: "4%" } };
export const Neutral: Story = { args: { trend: "neutral", change: "0%" } };

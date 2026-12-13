import { SeverityBar } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Security/Severity bar",
  component: SeverityBar,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 540 }}>
        <Story />
      </div>
    ),
  ],
  args: { counts: { critical: 3, high: 6, moderate: 12, low: 18, unreviewed: 4 } },
  argTypes: {
    counts: { control: "object" },
    label: { control: "text" },
    showLegend: { control: "boolean" },
  },
} satisfies Meta<typeof SeverityBar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Compact: Story = { args: { showLegend: false } };
export const Empty: Story = { args: { counts: {} } };

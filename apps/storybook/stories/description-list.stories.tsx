import { DescriptionList, StatusBadge } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Data display/Description list",
  component: DescriptionList,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    items: [
      { term: "Repository", value: "lafke/ui" },
      { term: "Branch", value: "main" },
      { term: "Latest scan", value: <StatusBadge status="passed" /> },
    ],
  },
  argTypes: {
    items: { control: false },
    layout: { control: "radio", options: ["columns", "stacked"] },
  },
} satisfies Meta<typeof DescriptionList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Columns: Story = {};
export const Stacked: Story = { args: { layout: "stacked" } };

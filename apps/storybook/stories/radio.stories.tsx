import { Radio, RadioGroup } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Radio",
  component: Radio,
  tags: ["autodocs"],
  args: { label: "Weekly", value: "weekly" },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {
  render: () => (
    <RadioGroup defaultValue="daily" aria-label="Scan frequency">
      <Radio value="daily" label="Daily" />
      <Radio value="weekly" label="Weekly" />
      <Radio value="never" label="Never" disabled />
    </RadioGroup>
  ),
};
export const Invalid: Story = {
  render: () => (
    <RadioGroup aria-label="Scan frequency">
      <Radio value="daily" label="Daily" error />
    </RadioGroup>
  ),
};

export const DisabledChecked: Story = {
  render: () => (
    <RadioGroup defaultValue="daily" aria-label="Scan frequency">
      <Radio value="daily" label="Daily" disabled />
    </RadioGroup>
  ),
};

import { RangeSlider, Slider } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { label: "Confidence threshold", defaultValue: 60 },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Range: Story = {
  render: (args) => <RangeSlider {...args} defaultValue={[20, 80]} />,
};

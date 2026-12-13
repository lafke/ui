import { RangeSlider, Slider } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { label: "Confidence threshold", defaultValue: 60 },
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: { type: "number", min: 0.01 } },
    showSteps: { control: "boolean" },
    largeStep: { control: "number" },
    minStepsBetweenValues: { control: "number" },
  },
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

export const Steps: Story = {
  args: { min: 0, max: 100, step: 10, largeStep: 20, showSteps: true },
};
export const RangeSteps: Story = {
  args: {
    label: "Scan window",
    min: 0,
    max: 24,
    step: 2,
    largeStep: 4,
    minStepsBetweenValues: 1,
    showSteps: true,
    defaultValue: [8, 18],
  },
  render: (args) => <RangeSlider {...args} />,
};

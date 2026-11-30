import { Stepper } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: { steps: ["Configure", "Review", "Finish"], current: 0 },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Stepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const StepOne: Story = {};
export const StepTwo: Story = { args: { current: 1 } };
export const Complete: Story = { args: { current: 3 } };
export const Error: Story = { args: { current: 1, errorAt: 1 } };

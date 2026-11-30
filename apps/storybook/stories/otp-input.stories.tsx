import { OtpInput } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/OTP input",
  component: OtpInput,
  tags: ["autodocs"],
  args: { label: "Verification code", description: "Enter the 6-digit code sent to your email." },
} satisfies Meta<typeof OtpInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "248619" } };
export const Invalid: Story = {
  args: { defaultValue: "248619", error: "Incorrect code. Try again." },
};
export const Disabled: Story = { args: { disabled: true } };

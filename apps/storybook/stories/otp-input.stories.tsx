import { OtpInput } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Forms/OTP input",
  component: OtpInput,
  tags: ["autodocs"],
  args: {
    label: "Verification code",
    description: "Enter the 6-digit code sent to your email.",
    clearAllOnDelete: false,
  },
  argTypes: {
    clearAllOnDelete: {
      control: "boolean",
      description:
        "While there is an error, Backspace or Delete in the last cell empties every cell.",
      table: { defaultValue: { summary: "false" } },
    },
  },
} satisfies Meta<typeof OtpInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { defaultValue: "248619" } };
export const Invalid: Story = {
  args: { defaultValue: "248619", error: "Incorrect code. Try again." },
};
/** Press Backspace or Delete in the last cell to start over. */
export const ClearAllOnDelete: Story = {
  args: { clearAllOnDelete: true },
  render: function Render(args) {
    const [value, setValue] = useState("248619");
    const [error, setError] = useState<string | undefined>("Incorrect code. Try again.");
    return (
      <OtpInput
        {...args}
        value={value}
        error={error}
        onValueChange={(next) => {
          setValue(next);
          setError(undefined);
        }}
        onValueComplete={() => setError("Incorrect code. Try again.")}
      />
    );
  },
};
export const Disabled: Story = { args: { disabled: true } };

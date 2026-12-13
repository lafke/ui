import { PasswordField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Password field",
  component: PasswordField,
  tags: ["autodocs"],
  args: { label: "Password", description: "Use at least 12 characters." },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof PasswordField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: "correct horse battery" } };
export const Invalid: Story = {
  args: { defaultValue: "short", error: "Please enter a valid value." },
};
export const Disabled: Story = { args: { disabled: true } };
const signup = { label: "New password", description: undefined };
export const Strength: Story = { args: { ...signup, strength: true, defaultValue: "lafke1" } };
export const StrengthPopover: Story = { args: { ...signup, strength: { mode: "popover" } } };
export const PasswordPolicy: Story = {
  args: {
    ...signup,
    strength: true,
    passwordRules: {
      minLength: 12,
      maxLength: 128,
      required: ["upper", "digit", { characters: "-_!@" }],
      maxConsecutive: 2,
    },
  },
};

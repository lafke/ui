import { FilterBuilder } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Forms/Filter builder",
  component: FilterBuilder,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 780 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    fields: [
      { value: "package", label: "Package" },
      {
        value: "severity",
        label: "Severity",
        options: [
          { value: "critical", label: "Critical" },
          { value: "high", label: "High" },
          { value: "moderate", label: "Moderate" },
        ],
      },
    ],
    defaultValue: {
      match: "all",
      rules: [
        { field: "severity", operator: "is", value: "high" },
        { field: "package", operator: "contains", value: "react" },
      ],
    },
  },
  argTypes: {
    fields: { control: "object" },
    label: { control: "text" },
    defaultValue: { control: "object" },
    value: { control: "object" },
    disabled: { control: "boolean" },
    onValueChange: { action: "change" },
  },
} satisfies Meta<typeof FilterBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Empty: Story = { args: { defaultValue: { match: "any", rules: [] } } };
export const Disabled: Story = { args: { disabled: true } };

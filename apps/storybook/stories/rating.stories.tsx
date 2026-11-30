import { Rating } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Rating",
  component: Rating,
  tags: ["autodocs"],
  args: { "aria-label": "Rating" },
  argTypes: { icon: { control: "inline-radio", options: ["star", "heart"] } },
} satisfies Meta<typeof Rating>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Three: Story = { args: { defaultValue: 3 } };
export const Five: Story = { args: { defaultValue: 5 } };
export const ReadOnly: Story = { args: { defaultValue: 4, readOnly: true } };
export const Disabled: Story = { args: { disabled: true } };

export const Heart: Story = { args: { icon: "heart", defaultValue: 3 } };
export const HeartReadOnly: Story = { args: { icon: "heart", defaultValue: 4, readOnly: true } };
export const HeartDisabled: Story = { args: { icon: "heart", defaultValue: 2, disabled: true } };
export const Icons: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      <Rating {...args} icon="star" defaultValue={3} aria-label="Star rating" />
      <Rating {...args} icon="heart" defaultValue={3} aria-label="Heart rating" />
    </div>
  ),
};

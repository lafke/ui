import { Button, Card, CardDescription, CardFooter, CardTitle, Switch } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Card",
  component: Card,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 400 }}>{Story()}</div>],
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const body = (
  <>
    <CardTitle>Dependency trust</CardTitle>
    <CardDescription>Record your decision to keep the project secure.</CardDescription>
    <CardFooter>
      <Button tone="secondary">Learn more</Button>
    </CardFooter>
  </>
);

export const Outlined: Story = { args: { variant: "outlined", children: body } };
export const Filled: Story = { args: { variant: "filled", children: body } };
export const Interactive: Story = { args: { variant: "interactive", tabIndex: 0, children: body } };
export const WithSwitch: Story = {
  args: {
    children: (
      <>
        <CardTitle>Scan preferences</CardTitle>
        <CardDescription>Choose which checks run on every scan.</CardDescription>
        <CardFooter>
          <Switch label="Scan on every commit" defaultChecked />
        </CardFooter>
      </>
    ),
  },
};

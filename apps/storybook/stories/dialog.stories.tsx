import { Button, Dialog, DialogClose } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Dialog",
  component: Dialog,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Save your changes?",
    description: "Your updated scan preferences will apply to all future reports.",
    trigger: <Button>Open dialog</Button>,
    actions: (
      <>
        <DialogClose render={<Button tone="secondary" />}>Cancel</DialogClose>
        <DialogClose render={<Button />}>Save changes</DialogClose>
      </>
    ),
  },
};

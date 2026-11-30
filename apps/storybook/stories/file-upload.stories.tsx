import { FileUpload } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/File upload",
  component: FileUpload,
  tags: ["autodocs"],
  args: { hint: "ZIP, JSON, or lockfiles · up to 10 MB" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 400 }}>{Story()}</div>],
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Uploading: Story = { args: { uploading: { name: "source.zip", percent: 56 } } };
export const Invalid: Story = { args: { error: "File exceeds the size limit." } };
export const Disabled: Story = { args: { disabled: true } };

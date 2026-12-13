import { Avatar, ChatBubble, ChatList } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const ada = <Avatar name="Ada Park" />;
const grace = <Avatar name="Grace Lee" />;

const meta = {
  title: "Data display/Chat bubble",
  component: ChatBubble,
  tags: ["autodocs"],
  argTypes: {
    side: { control: "inline-radio", options: ["start", "end"] },
    variant: { control: "inline-radio", options: ["outline", "muted", "primary"] },
  },
  args: {
    author: "Ada Park",
    avatar: ada,
    time: "09:30",
    children: "Is it safe to update this dependency?",
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 480 }}>{Story()}</div>],
} satisfies Meta<typeof ChatBubble>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Received: Story = {};
export const Sent: Story = {
  args: { side: "end", author: "Grace Lee", avatar: grace, status: "Read" },
};
export const Primary: Story = { args: { ...Sent.args, variant: "primary" } };
export const Typing: Story = { args: { typing: true, time: undefined } };
export const Failed: Story = { args: { ...Sent.args, error: "Not delivered" } };
export const LongContent: Story = {
  args: {
    children:
      "The advisory names every version before 4.17.21.\n\nhttps://example.com/advisories/GHSA-35jh-r3h4-6jhm-with-a-very-long-identifier-that-has-to-wrap",
  },
};
export const Conversation: Story = {
  render: () => (
    <ChatList aria-label="Review discussion">
      <ChatBubble author="Ada Park" avatar={ada} time="09:30">
        Is it safe to update this dependency?
      </ChatBubble>
      <ChatBubble author="Ada Park" avatar={ada} continued>
        CI reports drift in lafke.lock.
      </ChatBubble>
      <ChatBubble author="Grace Lee" side="end" avatar={grace} time="09:32" status="Read">
        Yes. The new version has provenance and no known advisories.
      </ChatBubble>
      <ChatBubble author="Ada Park" avatar={ada} typing />
    </ChatList>
  ),
};

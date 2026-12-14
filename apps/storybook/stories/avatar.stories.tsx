import { Avatar, AvatarGroup } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Photos from Unsplash, which its image service crops to the face.
const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=96&h=96&fit=crop&crop=faces&auto=format&q=80`;
const people = [
  { name: "Aki Kato", src: photo("1494790108377-be9c29b29330") },
  { name: "Yuki Mori", src: photo("1507003211169-0a1dd7228f2d") },
  { name: "Ren Noda", src: photo("1500648767791-00dcc994a43e") },
  { name: "Sora Ito", src: photo("1438761681033-6461ffad8d80") },
  { name: "Mio Abe", src: photo("1544005313-94ddf0286df2") },
];

const meta = {
  title: "Data display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Aki Kato", hoverEffect: "none" },
  argTypes: {
    hoverEffect: {
      control: "inline-radio",
      options: ["none", "lift", "slide"],
      description: "Moves the avatar under the pointer up or to the right.",
      table: { defaultValue: { summary: "none" } },
    },
  },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Photo: Story = { args: { src: people[0]!.src, size: "large" } };
export const Photos: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
      {people.map((person, index) => (
        <Avatar
          key={person.name}
          {...person}
          size="large"
          status={(["online", "away", "offline", "none", "none"] as const)[index]}
        />
      ))}
      <Avatar {...people[0]!} size="medium" />
      <Avatar {...people[0]!} size="small" />
    </div>
  ),
};
// A picture that cannot load leaves the initials.
export const BrokenPhoto: Story = { args: { src: "data:,", size: "large" } };
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Avatar {...args} size="small" />
      <Avatar {...args} size="medium" />
      <Avatar {...args} size="large" />
    </div>
  ),
};
export const Status: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16 }}>
      <Avatar {...args} size="large" status="online" />
      <Avatar {...args} size="large" status="away" />
      <Avatar {...args} size="large" status="offline" />
    </div>
  ),
};
export const Group: Story = {
  render: () => <AvatarGroup names={["Aki Kato", "Yuki Mori", "Ren Noda"]} />,
};
export const GroupHoverLift: Story = {
  args: { hoverEffect: "lift" },
  render: ({ hoverEffect }) => (
    <AvatarGroup
      names={["Aki Kato", "Yuki Mori", "Ren Noda", "Sora Ito", "Mio Abe"]}
      hoverEffect={hoverEffect}
    />
  ),
};
export const GroupHoverSlide: Story = { ...GroupHoverLift, args: { hoverEffect: "slide" } };
export const GroupOverflow: Story = {
  render: () => (
    <AvatarGroup names={["Aki Kato", "Yuki Mori", "Ren Noda", "Sora Ito", "Mio Abe"]} />
  ),
};

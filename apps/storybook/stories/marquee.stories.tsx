import { Badge, Marquee } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const packages = ["react 19.3.1", "vite 7.1.0", "semver 7.7.3", "postcss 8.5.6", "zod 4.1.12"];

const meta = {
  title: "Data display/Marquee",
  component: Marquee,
  tags: ["autodocs"],
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    duration: { control: { type: "range", min: 5, max: 60, step: 5 } },
  },
  args: {
    "aria-label": "Trusted packages",
    children: packages.map((name) => <Badge key={name}>{name}</Badge>),
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 480 }}>{Story()}</div>],
} satisfies Meta<typeof Marquee>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Reverse: Story = { args: { reverse: true } };
export const Paused: Story = { args: { paused: true } };
export const Vertical: Story = { args: { orientation: "vertical", duration: 15 } };
export const Links: Story = {
  args: {
    "aria-label": "Recent advisories",
    children: ["lodash", "semver", "postcss", "braces", "micromatch"].map((name) => (
      <a key={name} className="text-lafke-primary text-sm whitespace-nowrap" href={`#${name}`}>
        {name} advisory
      </a>
    )),
  },
};

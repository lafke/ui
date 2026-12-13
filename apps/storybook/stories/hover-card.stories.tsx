import { Avatar, HoverCard } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Overlay/Hover card",
  component: HoverCard,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ padding: 32 }}>{Story()}</div>],
} satisfies Meta<typeof HoverCard>;
export default meta;
type Story = StoryObj<typeof meta>;

const link = (
  <a href="#" style={{ color: "LinkText", textDecoration: "underline" }}>
    @lafke
  </a>
);

export const Project: Story = {
  args: {
    trigger: link,
    children: (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar name="Lafke website" size="large" />
          <div>
            <strong style={{ fontSize: 14 }}>Lafke website</strong>
            <div style={{ fontSize: 12, color: "var(--lafke-text-muted)" }}>Public project</div>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13 }}>
          Dependency trust and source security for every release.
        </p>
        <span style={{ fontSize: 12, color: "var(--lafke-text-muted)" }}>Updated 2 hours ago</span>
      </div>
    ),
  },
};
export const Member: Story = {
  args: {
    trigger: (
      <a href="#" style={{ color: "LinkText", textDecoration: "underline" }}>
        Aki Kato
      </a>
    ),
    children: (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar name="Aki Kato" size="large" />
          <div>
            <strong style={{ fontSize: 14 }}>Aki Kato</strong>
            <div style={{ fontSize: 12, color: "var(--lafke-text-muted)" }}>
              Workspace administrator
            </div>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13 }}>
          Maintains the project and reviews security decisions.
        </p>
        <span style={{ fontSize: 12, color: "var(--lafke-text-muted)" }}>Joined June 2026</span>
      </div>
    ),
  },
};

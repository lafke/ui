import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = { title: "Foundations/Colors" } satisfies Meta;
export default meta;

type Swatch = { name: string; token: string };

const groups: Array<{ title: string; swatches: Swatch[] }> = [
  {
    title: "Brand",
    swatches: ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"].map(
      (step) => ({ name: step, token: `--lafke-brand-${step}` }),
    ),
  },
  {
    title: "Surface and text",
    swatches: [
      { name: "Surface", token: "--lafke-surface" },
      { name: "Surface muted", token: "--lafke-surface-muted" },
      { name: "Border", token: "--lafke-border" },
      { name: "Text", token: "--lafke-text" },
      { name: "Text muted", token: "--lafke-text-muted" },
      { name: "Text disabled", token: "--lafke-text-disabled" },
    ],
  },
  {
    title: "Feedback",
    swatches: [
      { name: "Info", token: "--lafke-info" },
      { name: "Info subtle", token: "--lafke-info-subtle" },
      { name: "Success", token: "--lafke-success" },
      { name: "Success subtle", token: "--lafke-success-subtle" },
      { name: "Warning", token: "--lafke-warning" },
      { name: "Warning subtle", token: "--lafke-warning-subtle" },
      { name: "Danger", token: "--lafke-danger" },
      { name: "Danger hover", token: "--lafke-danger-hover" },
      { name: "Danger subtle", token: "--lafke-danger-subtle" },
    ],
  },
];

export const Palette: StoryObj = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 48,
        fontFamily: "var(--lafke-font-sans)",
        color: "var(--lafke-text)",
      }}
    >
      {groups.map((group) => (
        <section key={group.title}>
          <h3 style={{ margin: "0 0 20px", fontSize: 20, fontWeight: 500, lineHeight: "28px" }}>
            {group.title}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: 24,
            }}
          >
            {group.swatches.map((s) => (
              <div
                key={s.token}
                style={{
                  overflow: "hidden",
                  border: "1px solid var(--lafke-border)",
                  borderRadius: 8,
                  background: "var(--lafke-surface)",
                }}
              >
                <div
                  style={{
                    height: 72,
                    boxSizing: "content-box",
                    background: `var(${s.token})`,
                    borderBottom: "1px solid var(--lafke-border)",
                  }}
                />
                <div style={{ padding: "12px 12px 14px", display: "grid", gap: 4 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, lineHeight: "20px" }}>
                    {s.name}
                  </span>
                  <span
                    style={{ fontSize: 12, lineHeight: "16px", color: "var(--lafke-text-muted)" }}
                  >
                    {getComputedStyle(document.documentElement).getPropertyValue(s.token).trim()}
                  </span>
                  <code
                    style={{
                      fontFamily: "var(--lafke-font-mono)",
                      fontSize: 11,
                      lineHeight: "16px",
                      color: "var(--lafke-text-disabled)",
                      wordBreak: "break-all",
                    }}
                  >
                    {s.token}
                  </code>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

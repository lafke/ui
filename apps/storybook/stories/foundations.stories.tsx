import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = { title: "Foundations/Colors" } satisfies Meta;
export default meta;

type Swatch = { name: string; token: string; hex: string };

const groups: Array<{ title: string; swatches: Swatch[] }> = [
  {
    title: "Brand",
    swatches: [
      ["50", "#f3f7ff"],
      ["100", "#e3edff"],
      ["200", "#c7dbff"],
      ["300", "#a1c2ff"],
      ["400", "#70a1fd"],
      ["500", "#3f7efa"],
      ["600", "#0057f5"],
      ["700", "#0e4cc7"],
      ["800", "#13409b"],
      ["900", "#143579"],
      ["950", "#0e2248"],
    ].map(([step, hex]) => ({ name: step!, token: `--lafke-brand-${step}`, hex: hex! })),
  },
  {
    title: "Surface and text",
    swatches: [
      { name: "Surface", token: "--lafke-surface", hex: "#ffffff" },
      { name: "Surface muted", token: "--lafke-surface-muted", hex: "#e6ecf5" },
      { name: "Border", token: "--lafke-border", hex: "#c7dbff" },
      { name: "Text", token: "--lafke-text", hex: "#0e2248" },
      { name: "Text muted", token: "--lafke-text-muted", hex: "#143579" },
      { name: "Text disabled", token: "--lafke-text-disabled", hex: "#61718b" },
    ],
  },
  {
    title: "Feedback",
    swatches: [
      { name: "Info", token: "--lafke-info", hex: "#0057f5" },
      { name: "Info subtle", token: "--lafke-info-subtle", hex: "#f3f7ff" },
      { name: "Success", token: "--lafke-success", hex: "#167047" },
      { name: "Success subtle", token: "--lafke-success-subtle", hex: "#edf9f1" },
      { name: "Warning", token: "--lafke-warning", hex: "#865000" },
      { name: "Warning subtle", token: "--lafke-warning-subtle", hex: "#fff6e5" },
      { name: "Danger", token: "--lafke-danger", hex: "#b42336" },
      { name: "Danger hover", token: "--lafke-danger-hover", hex: "#8a1828" },
      { name: "Danger subtle", token: "--lafke-danger-subtle", hex: "#fff0f2" },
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
                    {s.hex}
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

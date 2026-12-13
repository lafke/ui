/// <reference types="vite/client" />
import { DataTable } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import theme from "@lafke/tokens/theme.css?raw";
import variables from "@lafke/tokens/variables.css?raw";

export default { title: "Foundations/Tokens" } satisfies Meta;

// Read the published CSS so the reference follows changes to the package.
const tokens = Array.from(
  variables.matchAll(/(--lafke-[\w-]+):\s*([^;]+);/g),
  ([, name, value]) => ({ name: name!, value }),
);
const aliases = Array.from(theme.matchAll(/--([\w-]+):\s*([^;]+);/g), ([, name, value]) => ({
  name: name!,
  value: value!,
}));

function utility(name: string) {
  return name.replace(/^color-/, "bg-").replace(/^radius-/, "rounded-");
}

const rows = tokens
  .filter(({ name }, index) => tokens.findIndex((t) => t.name === name) === index)
  .map(({ name, value }) => {
    const examples = aliases
      .filter((alias) => alias.value.includes(`var(${name})`))
      .map((alias) => utility(alias.name.replace("--line-height", "")));
    if (name === "--lafke-spacing") examples.push("gap-3, px-1.5, h-11 (Tailwind scale)");
    if (name.startsWith("--lafke-duration-")) examples.push(name.replace("--lafke-", ""));
    if (name.startsWith("--lafke-shadow-")) examples.push(`shadow-(${name})`);
    if (!examples.length) {
      const standard = name.replace("--lafke-", "").replace("--line-height", "");
      if (/^(radius-|tracking-|ease-|text-)/.test(standard)) examples.push(utility(standard));
    }
    return { name, value, examples: examples.join(", ") };
  });

export const Reference: StoryObj = {
  render: () => (
    <section
      style={{
        maxWidth: 1024,
        margin: "0 auto",
        fontFamily: "var(--lafke-font-sans)",
        color: "var(--lafke-text)",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontWeight: 600,
          fontSize: "var(--lafke-text-2xl)",
          lineHeight: "var(--lafke-text-2xl--line-height)",
        }}
      >
        Design tokens
      </h1>
      <p
        style={{
          margin: "1em 0",
          fontSize: "var(--lafke-text-sm)",
          lineHeight: "var(--lafke-text-sm--line-height)",
        }}
      >
        Color names work with bg, text, border, fill and outline. Spacing also supports gap, margin
        and sizing. Text sizes include line height.
      </p>
      <div style={{ overflowX: "auto" }}>
        <div style={{ minWidth: 760 }}>
          <DataTable
            rows={rows}
            caption="Lafke variables and utility examples"
            getRowId={(row) => row.name}
            columns={[
              { key: "name", header: "Variable" },
              { key: "value", header: "Default" },
              { key: "examples", header: "Example utilities" },
            ]}
          />
        </div>
      </div>
    </section>
  ),
};

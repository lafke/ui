import { useState, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Boxes, History, LayoutDashboard, Settings, ShieldAlert } from "lucide-react";
import {
  AppShell,
  Button,
  DataTable,
  DescriptionList,
  FindingCard,
  FindingCardSection,
  FindingRow,
  FixCommand,
  Select,
  SeverityBar,
  SourceSnippet,
  Statistic,
  StatusBadge,
  Switch,
  TextField,
} from "@lafke/ui";

export default { title: "Product/Workspace", parameters: { layout: "fullscreen" } } satisfies Meta;

const pages = [
  { label: "Overview", href: "#overview", icon: LayoutDashboard },
  { label: "Vulnerabilities", href: "#findings", icon: ShieldAlert },
  { label: "Package", href: "#package", icon: Boxes },
  { label: "Scan results", href: "#scan", icon: History },
  { label: "Project settings", href: "#settings", icon: Settings },
] as const;
type Page = (typeof pages)[number]["href"] | "#detail";

const findings = [
  {
    name: "form-data",
    version: "4.0.2",
    fixed: "4.0.4",
    severity: "critical",
    summary: "Predictable multipart boundary",
    id: "CVE-2025-7783",
  },
  {
    name: "lodash",
    version: "4.17.20",
    fixed: "4.17.21",
    severity: "high",
    summary: "Command injection in template compilation",
    id: "CVE-2021-23337",
  },
  {
    name: "semver",
    version: "7.5.1",
    fixed: "7.5.2",
    severity: "high",
    summary: "Regular expression denial of service",
    id: "CVE-2022-25883",
  },
  {
    name: "cookie",
    version: "0.6.0",
    fixed: "0.7.0",
    severity: "low",
    summary: "Invalid characters in cookie attributes",
    id: "CVE-2024-47764",
  },
] as const;
const scans = [
  { commit: "8e7b104", started: "Today, 14:32", duration: "42 s", findings: 4 },
  { commit: "5fd42a1", started: "Today, 10:08", duration: "39 s", findings: 6 },
  { commit: "b9c87a4", started: "Yesterday, 17:46", duration: "44 s", findings: 6 },
];
const muted = { color: "var(--lafke-text-muted)" };
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ minWidth: 0 }}>
      <h2
        style={{
          margin: "0 0 12px",
          fontSize: "var(--lafke-text-base)",
          lineHeight: "var(--lafke-text-base--line-height)",
          fontWeight: 600,
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Workspace({ start }: { start: Page }) {
  const [page, setPage] = useState(start);
  const [selected, setSelected] = useState<(typeof findings)[number]>(findings[0]);
  const [query, setQuery] = useState("");
  const [severity, setSeverity] = useState("all");
  const [project, setProject] = useState("api-gateway");
  const [saved, setSaved] = useState(false);
  const [blocking, setBlocking] = useState(true);
  const [policy, setPolicy] = useState(true);
  const [branch, setBranch] = useState("main");
  const current = page === "#detail" ? "#findings" : page;
  const visible = findings.filter(
    (f) =>
      (severity === "all" || severity === f.severity) &&
      [f.name, f.summary, f.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const rows = (entries: (typeof findings)[number][]) =>
    entries.map((f) => (
      <FindingRow
        key={f.id}
        title={f.name}
        meta={f.version}
        severity={f.severity}
        summary={f.summary}
        fixedVersion={f.fixed}
        onClick={() => {
          setSelected(f);
          setPage("#detail");
        }}
      />
    ));
  const distribution = <SeverityBar counts={{ critical: 1, high: 2, low: 1 }} />;
  const review = (
    <Button size="small" onClick={() => setPage("#findings")}>
      Review findings
    </Button>
  );
  return (
    <div style={{ display: "grid", minHeight: "100dvh", gridTemplateColumns: "minmax(0,1fr)" }}>
      <AppShell
        header={
          <h1 style={{ font: "inherit", margin: 0 }}>
            {page === "#detail" ? "Vulnerability" : pages.find((p) => p.href === current)?.label}
          </h1>
        }
        actions={page === "#overview" || page === "#scan" ? review : undefined}
        navigation={{
          heading: project,
          label: project,
          items: pages,
          current,
          onNavigate: (item) => {
            const target = pages.find((p) => p.href === item.href);
            if (target) setPage(target.href);
          },
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr)",
            gap: 28,
            maxWidth: 1120,

            alignContent: "start",
          }}
        >
          {page === "#overview" && (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
                  gap: 16,
                }}
              >
                <Statistic
                  label="Open findings"
                  value="4"
                  trend="down"
                  change="2"
                  caption="Since last scan"
                />
                <Statistic label="Critical" value="1" caption="Release blocker" />
                <Statistic label="Packages" value="318" caption="24 direct dependencies" />
                <Statistic label="Fixes available" value="4" caption="All findings" />
              </div>
              <Section title="Severity distribution">{distribution}</Section>
              <Section title="Priority fixes">{rows(findings.slice(0, 2))}</Section>
              <Section title="Recent scans">
                <DataTable
                  rows={scans}
                  getRowId={(r) => r.commit}
                  columns={[
                    { key: "started", header: "Started" },
                    {
                      key: "commit",
                      header: "Commit",
                      cell: (r) => (
                        <span style={{ fontFamily: "var(--lafke-font-mono)" }}>{r.commit}</span>
                      ),
                    },
                    { key: "duration", header: "Duration" },
                    { key: "findings", header: "Findings" },
                  ]}
                />
              </Section>
            </>
          )}
          {page === "#findings" && (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))",
                  gap: 12,
                }}
              >
                <TextField
                  label="Search"
                  placeholder="Package, advisory or description"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <Select
                  label="Severity"
                  options={["all", "critical", "high", "low"].map((value) => ({
                    value,
                    label:
                      value === "all"
                        ? "All severities"
                        : value.charAt(0).toUpperCase() + value.slice(1),
                  }))}
                  value={severity}
                  onValueChange={(v) => setSeverity(v ?? "all")}
                />
              </div>
              <Section title={`Open findings (${visible.length})`}>
                {visible.length ? (
                  rows(visible)
                ) : (
                  <span role="status" style={muted}>
                    No findings match these filters.
                  </span>
                )}
              </Section>
            </>
          )}
          {page === "#detail" && (
            <>
              <FindingCard
                title={selected.summary}
                reference={selected.id}
                severity={selected.severity}
                location="package.json"
              >
                <FindingCardSection title="Installed dependency">
                  <SourceSnippet
                    code={`"dependencies": {\n  "${selected.name}": "${selected.version}"\n}`}
                    highlight={[2]}
                  />
                </FindingCardSection>
                <FindingCardSection title={`Upgrade to ${selected.fixed}`}>
                  <FixCommand command={`npm install ${selected.name}@${selected.fixed}`} />
                </FindingCardSection>
              </FindingCard>
              <div>
                <Button tone="secondary" onClick={() => setPage("#package")}>
                  View package
                </Button>
              </div>
            </>
          )}
          {page === "#package" && (
            <>
              <Section title={selected.name}>
                <DescriptionList
                  items={[
                    { term: "Installed version", value: selected.version },
                    { term: "First patched version", value: selected.fixed },
                    { term: "Dependency", value: "Direct · Production" },
                    { term: "Manifest", value: "package.json" },
                  ]}
                />
              </Section>
              <Section title="Open advisory">{rows([selected])}</Section>
              <Section title="Update dependency">
                <FixCommand command={`npm install ${selected.name}@${selected.fixed}`} />
              </Section>
            </>
          )}
          {page === "#settings" && (
            <form
              style={{ maxWidth: 480, display: "grid", gap: 20 }}
              onSubmit={(event) => {
                event.preventDefault();
                setProject(String(new FormData(event.currentTarget).get("project")).trim());
                setPolicy(blocking);
                setSaved(true);
              }}
              onChange={() => setSaved(false)}
            >
              <TextField
                required
                label="Project name"
                name="project"
                defaultValue={project}
                pattern=".*[^ ].*"
                maxLength={24}
              />
              <Select
                label="Default branch"
                options={["main", "staging"].map((value) => ({ value, label: value }))}
                value={branch}
                onValueChange={(v) => {
                  setBranch(v ?? "main");
                  setSaved(false);
                }}
              />
              <Switch
                checked={blocking}
                onCheckedChange={(v) => {
                  setBlocking(v);
                  setSaved(false);
                }}
                label="Block releases with critical findings"
              />
              <div>
                <Button type="submit">Save changes</Button>{" "}
                <span role="status" style={muted}>
                  {saved ? "Changes saved" : ""}
                </span>
              </div>
            </form>
          )}
          {page === "#scan" && (
            <>
              <Section title="Dependency scan">
                <DescriptionList
                  items={[
                    {
                      term: "Release policy",
                      value: <StatusBadge status={policy ? "failed" : "passed"} />,
                    },
                    { term: "Revision", value: "main · 8e7b104" },
                    { term: "Started", value: scans[0]!.started },
                    { term: "Duration", value: scans[0]!.duration },
                  ]}
                />
              </Section>
              <Section title="4 findings across 318 packages">
                {distribution}
                {rows([...findings])}
              </Section>
            </>
          )}
        </div>
      </AppShell>
    </div>
  );
}
export const Dashboard: StoryObj = { render: () => <Workspace start="#overview" /> };
export const Vulnerabilities: StoryObj = { render: () => <Workspace start="#findings" /> };
export const VulnerabilityDetail: StoryObj = { render: () => <Workspace start="#detail" /> };
export const PackageDetail: StoryObj = { render: () => <Workspace start="#package" /> };
export const ProjectSettings: StoryObj = { render: () => <Workspace start="#settings" /> };
export const ScanResults: StoryObj = { render: () => <Workspace start="#scan" /> };

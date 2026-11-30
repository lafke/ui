import { Badge, type BadgeProps, type BadgeTone } from "../badge";

export type Severity = "critical" | "high" | "moderate" | "low" | "unreviewed";

const tones: Record<Severity, { tone: BadgeTone; variant: BadgeProps["variant"]; label: string }> =
  {
    critical: { tone: "error", variant: "solid", label: "Critical" },
    high: { tone: "error", variant: "subtle", label: "High" },
    moderate: { tone: "warning", variant: "subtle", label: "Moderate" },
    low: { tone: "info", variant: "subtle", label: "Low" },
    unreviewed: { tone: "neutral", variant: "subtle", label: "Unreviewed" },
  };

export interface SeverityBadgeProps extends Omit<BadgeProps, "tone" | "variant"> {
  severity: Severity;
}

/** A vulnerability severity as a Badge. Children replace the default label. */
export function SeverityBadge({ severity, children, ...props }: SeverityBadgeProps) {
  const { tone, variant, label } = tones[severity];
  return (
    <Badge tone={tone} variant={variant} {...props}>
      {children ?? label}
    </Badge>
  );
}

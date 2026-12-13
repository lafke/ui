import { CheckCircle2, CircleDashed, CircleX, LoaderCircle, MinusCircle } from "lucide-react";
import { Badge, type BadgeProps, type BadgeTone } from "../badge";
import { cn } from "../../utils/cn";

export type WorkflowStatus = "pending" | "running" | "passed" | "failed" | "cancelled";
export interface StatusBadgeProps extends Omit<BadgeProps, "tone"> {
  status: WorkflowStatus;
}
const states = {
  pending: { tone: "neutral", icon: CircleDashed, label: "Pending" },
  running: { tone: "info", icon: LoaderCircle, label: "Running" },
  passed: { tone: "success", icon: CheckCircle2, label: "Passed" },
  failed: { tone: "error", icon: CircleX, label: "Failed" },
  cancelled: { tone: "neutral", icon: MinusCircle, label: "Cancelled" },
} satisfies Record<WorkflowStatus, { tone: BadgeTone; icon: typeof CircleDashed; label: string }>;
export function StatusBadge({ status, children, className, ...props }: StatusBadgeProps) {
  const { tone, icon: Icon, label } = states[status];
  return (
    <Badge
      {...props}
      tone={tone}
      data-status={status}
      className={cn("lafke-status-badge gap-1.5", className)}
    >
      <Icon
        aria-hidden="true"
        size={14}
        className={cn(
          "lafke-status-badge__icon",
          status === "running" && "motion-safe:animate-spin",
        )}
      />
      {children ?? label}
    </Badge>
  );
}

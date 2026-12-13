import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type AvatarStatus = "none" | "online" | "away" | "offline";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Used for the initials and the accessible name. */
  name: string;
  src?: string;
  size?: "small" | "medium" | "large";
  status?: AvatarStatus;
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = words[0]!;
  const last = words.length > 1 ? words[words.length - 1]! : "";
  return (first.charAt(0) + (last ? last.charAt(0) : first.charAt(1))).toUpperCase();
}

export const avatarSizes = {
  small: "size-5",
  medium: "size-7",
  large: "size-10",
} satisfies Record<NonNullable<AvatarProps["size"]>, string>;
export function Avatar({
  name,
  src,
  size = "medium",
  status = "none",
  className,
  ...props
}: AvatarProps) {
  return (
    <span
      className={cn("lafke-avatar-wrap relative inline-flex flex-none", className)}
      data-size={size}
      {...props}
    >
      <BaseAvatar.Root
        className={cn(
          "lafke-avatar inline-flex items-center justify-center overflow-hidden box-border border border-solid border-lafke-line rounded-full bg-lafke-surface-muted text-lafke-default font-lafke-sans font-medium align-middle",
          avatarSizes[size],
          size === "large" ? "text-sm" : "text-xs",
          "leading-none",
        )}
        role="img"
        aria-label={name}
      >
        {src ? (
          <BaseAvatar.Image
            className="lafke-avatar__image size-full object-cover"
            src={src}
            alt=""
          />
        ) : null}
        <BaseAvatar.Fallback className="lafke-avatar__fallback">
          {initials(name)}
        </BaseAvatar.Fallback>
      </BaseAvatar.Root>
      {status !== "none" ? (
        <span
          className={cn(
            "lafke-avatar__status box-content absolute -right-0.5 -bottom-0.5 size-2 border border-solid border-lafke-surface rounded-full data-[status=online]:bg-lafke-success data-[status=away]:bg-lafke-warning-solid data-[status=offline]:bg-lafke-disabled",
            size === "large" && "size-2.5",
          )}
          data-status={status}
          role="img"
          aria-label={status}
        />
      ) : null}
    </span>
  );
}

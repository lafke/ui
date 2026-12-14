import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export type AvatarStatus = "none" | "online" | "away" | "offline";

/** Moves the avatar under the pointer up or to the right, in front of its neighbors. */
export type AvatarHoverEffect = "none" | "lift" | "slide";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Used for the initials and the accessible name. */
  name: string;
  src?: string;
  size?: "small" | "medium" | "large";
  status?: AvatarStatus;
  hoverEffect?: AvatarHoverEffect;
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
// The wrapper takes the hover and stays put, so the pointer cannot lose what it moved.
const hoverMoves = {
  none: "",
  lift: "group-hover/avatar:-translate-y-1",
  slide: "group-hover/avatar:translate-x-1",
} satisfies Record<AvatarHoverEffect, string>;
const hoverTransition =
  "transition-[translate] duration-150 ease-in-out motion-reduce:transition-none";

export function Avatar({
  name,
  src,
  size = "medium",
  status = "none",
  hoverEffect = "none",
  className,
  ...props
}: AvatarProps) {
  const motion = hoverEffect === "none" ? "" : cn(hoverTransition, hoverMoves[hoverEffect]);
  return (
    <span
      className={cn(
        "lafke-avatar-wrap relative inline-flex flex-none",
        motion && "group/avatar hover:z-1",
        className,
      )}
      data-size={size}
      data-hover={hoverEffect === "none" ? undefined : hoverEffect}
      {...props}
    >
      <BaseAvatar.Root
        className={cn(
          "lafke-avatar inline-flex items-center justify-center overflow-hidden box-border border border-solid border-lafke-line rounded-full bg-lafke-surface-muted text-lafke-default font-lafke-sans font-medium align-middle",
          avatarSizes[size],
          size === "large" ? "text-sm" : "text-xs",
          "leading-none",
          motion,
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
            motion,
          )}
          data-status={status}
          role="img"
          aria-label={status}
        />
      ) : null}
    </span>
  );
}

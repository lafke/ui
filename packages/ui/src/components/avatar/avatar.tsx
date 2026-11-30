import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./avatar.css";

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

export function Avatar({
  name,
  src,
  size = "medium",
  status = "none",
  className,
  ...props
}: AvatarProps) {
  return (
    <span className={cx("lafke-avatar-wrap", className)} data-size={size} {...props}>
      <BaseAvatar.Root className="lafke-avatar" role="img" aria-label={name}>
        {src ? <BaseAvatar.Image className="lafke-avatar__image" src={src} alt="" /> : null}
        <BaseAvatar.Fallback className="lafke-avatar__fallback">
          {initials(name)}
        </BaseAvatar.Fallback>
      </BaseAvatar.Root>
      {status !== "none" ? (
        <span
          className="lafke-avatar__status"
          data-status={status}
          role="img"
          aria-label={status}
        />
      ) : null}
    </span>
  );
}

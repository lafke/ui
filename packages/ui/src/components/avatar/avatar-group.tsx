import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { Avatar, type AvatarProps } from "./avatar";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  names: string[];
  /** How many avatars to show before "+N". */
  max?: number;
  size?: AvatarProps["size"];
}

export function AvatarGroup({
  names,
  max = 3,
  size = "large",
  className,
  ...props
}: AvatarGroupProps) {
  const shown = names.slice(0, max);
  const rest = names.length - shown.length;
  return (
    <div className={cx("lafke-avatar-group", className)} role="group" {...props}>
      {shown.map((name) => (
        <Avatar key={name} name={name} size={size} />
      ))}
      {rest > 0 ? (
        <span
          className="lafke-avatar-group__more"
          data-size={size}
          role="img"
          aria-label={`${rest} more`}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { Avatar, avatarSizes, type AvatarProps } from "./avatar";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  names: string[];
  /** How many avatars to show before "+N". */
  max?: number;
  size?: AvatarProps["size"];
  /** How each avatar moves under the pointer. "+N" stays still. */
  hoverEffect?: AvatarProps["hoverEffect"];
}

export function AvatarGroup({
  names,
  max = 3,
  size = "large",
  hoverEffect,
  className,
  ...props
}: AvatarGroupProps) {
  const shown = names.slice(0, max);
  const rest = names.length - shown.length;
  return (
    <div
      className={cn(
        "lafke-avatar-group inline-flex [&>*+*]:-ml-2 [&_.lafke-avatar]:border-lafke-surface [&>:nth-child(2)_.lafke-avatar]:bg-lafke-line",
        className,
      )}
      role="group"
      {...props}
    >
      {shown.map((name) => (
        <Avatar key={name} name={name} size={size} hoverEffect={hoverEffect} />
      ))}
      {rest > 0 ? (
        <span
          className={cn(
            "lafke-avatar-group__more relative inline-flex items-center justify-center box-border border border-solid border-lafke-surface rounded-full bg-lafke-inverse text-lafke-on-primary font-lafke-sans font-medium text-xs",
            avatarSizes[size],
          )}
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

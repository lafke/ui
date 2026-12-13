import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "outlined" | "filled" | "interactive";
}

const variants = {
  outlined: "",
  filled: "border-transparent bg-lafke-brand-50",
  interactive:
    "cursor-pointer transition-[border-color,box-shadow] duration-150 ease-in-out hover:border-lafke-primary hover:shadow-(--lafke-shadow-md) focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1 motion-reduce:transition-none",
} satisfies Record<NonNullable<CardProps["variant"]>, string>;

export function Card({ variant = "outlined", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "lafke-card box-border p-6 border border-solid border-lafke-line rounded-lg bg-lafke-surface text-lafke-default font-lafke-sans",
        variants[variant],
        className,
      )}
      data-variant={variant}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("lafke-card__title m-0 text-sm font-medium", className)} {...props} />;
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("lafke-card__description m-0 mt-2 text-sm", className)} {...props} />;
}

/** Content below a divider: a button, a switch, a link. */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "lafke-card__footer flex items-center justify-between mt-4 pt-4 border-0 border-t border-solid border-t-lafke-line text-sm leading-[normal]",
        className,
      )}
      {...props}
    />
  );
}

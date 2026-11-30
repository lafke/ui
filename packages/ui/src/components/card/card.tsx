import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./card.css";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "outlined" | "filled" | "interactive";
}

export function Card({ variant = "outlined", className, ...props }: CardProps) {
  return <div className={cx("lafke-card", className)} data-variant={variant} {...props} />;
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx("lafke-card__title", className)} {...props} />;
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx("lafke-card__description", className)} {...props} />;
}

/** Content below a divider: a button, a switch, a link. */
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("lafke-card__footer", className)} {...props} />;
}

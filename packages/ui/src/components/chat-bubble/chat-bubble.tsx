import { CircleAlert } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";

export type ChatBubbleSide = "start" | "end";
export type ChatBubbleVariant = "outline" | "muted" | "primary";

export interface ChatBubbleProps extends HTMLAttributes<HTMLElement> {
  /** Who wrote the message. Always announced, even when hidden by `continued`. */
  author: string;
  /** `end` is for the reader's own messages. */
  side?: ChatBubbleSide;
  /** Defaults to `outline` at the start side and `muted` at the end side. */
  variant?: ChatBubbleVariant;
  /** Decorative, because the author is already named. Usually an Avatar. */
  avatar?: ReactNode;
  time?: ReactNode;
  /** A short note under the bubble, such as "Read". */
  status?: ReactNode;
  /** Why the message failed. Replaces `status`. */
  error?: ReactNode;
  /** Follows a message by the same author: hides the header and avatar, and sits closer. */
  continued?: boolean;
  /** Shows that the author is writing, in place of the message. */
  typing?: boolean;
}

const variants = {
  outline: "border-lafke-line bg-lafke-surface text-lafke-default",
  muted: "border-transparent bg-lafke-surface-muted text-lafke-default",
  primary:
    "border-transparent bg-lafke-primary text-lafke-on-primary [&_a]:text-inherit [&_a]:underline",
} satisfies Record<ChatBubbleVariant, string>;

export function ChatBubble({
  author,
  side = "start",
  variant = side === "end" ? "muted" : "outline",
  avatar,
  time,
  status,
  error,
  continued = false,
  typing = false,
  className,
  children,
  ...props
}: ChatBubbleProps) {
  return (
    <article
      className={cn(
        "lafke-chat flex items-start gap-2 m-0 text-lafke-default font-lafke-sans data-[side=end]:flex-row-reverse group/chat",
        className,
      )}
      data-side={side}
      data-variant={variant}
      data-continued={continued ? "" : undefined}
      {...props}
    >
      {avatar ? (
        // A continued message keeps the column, so its bubble stays aligned.
        <span
          className={cn("lafke-chat__avatar flex flex-none", continued && "invisible h-0")}
          aria-hidden="true"
        >
          {avatar}
        </span>
      ) : null}
      <div className="lafke-chat__body flex flex-col items-start gap-1 min-w-0 max-w-4/5 group-data-[side=end]/chat:items-end">
        <div
          className={cn(
            "lafke-chat__header flex items-baseline gap-2 text-xs",
            continued && "sr-only",
          )}
        >
          <span className="lafke-chat__author font-medium">{author}</span>
          {time ? (
            <span className="lafke-chat__time text-lafke-muted tabular-nums">{time}</span>
          ) : null}
        </div>
        <div
          className={cn(
            "lafke-chat__bubble box-border max-w-full px-3 py-2 border border-solid rounded-md text-sm wrap-anywhere",
            variants[variant],
            // Keeps the line breaks of plain text without spacing out rendered markup.
            typeof children === "string" && "whitespace-pre-wrap",
            error && "border-lafke-danger",
          )}
        >
          {typing ? (
            <span
              className={cn(
                "lafke-chat__typing flex items-center gap-1 h-5",
                variant !== "primary" && "text-lafke-muted",
              )}
            >
              {/* The header already names the author. */}
              <span className="lafke-chat__typing-label sr-only">is typing</span>
              {["", "[animation-delay:200ms]", "[animation-delay:400ms]"].map((delay) => (
                <span
                  key={delay}
                  className={cn(
                    "lafke-chat__dot size-1.5 rounded-full bg-current animate-pulse motion-reduce:animate-none",
                    delay,
                  )}
                  aria-hidden="true"
                />
              ))}
            </span>
          ) : (
            children
          )}
        </div>
        {error ? (
          <div className="lafke-chat__error flex items-center gap-1 text-lafke-danger text-xs">
            <CircleAlert size={12} aria-hidden="true" />
            {error}
          </div>
        ) : status ? (
          <div className="lafke-chat__status text-lafke-muted text-xs">{status}</div>
        ) : null}
      </div>
    </article>
  );
}

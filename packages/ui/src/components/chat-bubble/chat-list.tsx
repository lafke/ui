import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface ChatListProps extends HTMLAttributes<HTMLDivElement> {
  /** The accessible name of the conversation. */
  "aria-label": string;
}

/** A conversation log: screen readers announce messages as they are added. */
export function ChatList({ className, ...props }: ChatListProps) {
  return (
    <div
      role="log"
      className={cn("lafke-chat-list flex flex-col gap-4 [&>[data-continued]]:-mt-3", className)}
      {...props}
    />
  );
}

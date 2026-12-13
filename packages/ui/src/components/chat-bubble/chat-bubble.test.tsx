import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChatBubble, ChatList } from "../..";

describe("ChatBubble", () => {
  it("sits in a named log and names its author", () => {
    render(
      <ChatList aria-label="Review discussion">
        <ChatBubble author="Ada" time="09:30" avatar={<span role="img" aria-label="Ada" />}>
          Is this safe to update?
        </ChatBubble>
        <ChatBubble author="Ada" continued>
          The lockfile changed.
        </ChatBubble>
      </ChatList>,
    );
    expect(screen.getByRole("log", { name: "Review discussion" })).toBeTruthy();
    expect(screen.getAllByRole("article")).toHaveLength(2);
    // The hidden header of a continued message still names the author.
    expect(screen.getAllByText("Ada")).toHaveLength(2);
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("describes typing and replaces the status with an error", () => {
    render(
      <>
        <ChatBubble author="Grace" typing />
        <ChatBubble author="Ada" side="end" status="Sent" error="Not delivered">
          Retry this
        </ChatBubble>
      </>,
    );
    expect(screen.getByText("is typing")).toBeTruthy();
    expect(screen.getByText("Not delivered")).toBeTruthy();
    expect(screen.queryByText("Sent")).toBeNull();
  });
});

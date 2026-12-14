import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AvatarGroup } from "./avatar-group";

const moved = () => screen.getByRole("img", { name: "Aki Kato" }).parentElement!;

it("hands the hover effect to each avatar, and has none unless asked", () => {
  const { rerender } = render(<AvatarGroup names={["Aki Kato", "Yuki Mori"]} />);
  expect(moved().dataset.hover).toBeUndefined();
  rerender(<AvatarGroup names={["Aki Kato", "Yuki Mori"]} hoverEffect="slide" />);
  expect(moved().dataset.hover).toBe("slide");
  expect(screen.getByRole("img", { name: "Yuki Mori" }).parentElement!.dataset.hover).toBe("slide");
});

import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";
import { Sidebar } from "./sidebar";
import { House, Settings } from "lucide-react";
it("keeps link names and current page when collapsed", () => {
  render(
    <Sidebar
      current="/"
      items={[
        { label: "Home", href: "/", icon: House },
        { label: "Settings", href: "/settings", icon: Settings, disabled: true },
      ]}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
  expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "Settings" }).hasAttribute("href")).toBe(false);
  expect(screen.getByRole("button", { name: "Expand sidebar" }).getAttribute("aria-expanded")).toBe(
    "false",
  );
});

it("names a collapsed link with a tooltip on focus", async () => {
  render(<Sidebar defaultCollapsed items={[{ label: "Reports", href: "/r", icon: House }]} />);
  const link = screen.getByRole("link", { name: "Reports" });
  expect(link.hasAttribute("title")).toBe(false);
  act(() => link.focus());
  await waitFor(() =>
    expect(document.querySelector(".lafke-tooltip")?.textContent).toBe("Reports"),
  );
});

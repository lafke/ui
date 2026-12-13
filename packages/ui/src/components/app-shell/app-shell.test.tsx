import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AppShell } from "./app-shell";
import { House } from "lucide-react";
it("provides named navigation and a main landmark", () => {
  render(
    <AppShell
      navigation={{ label: "Workspace", items: [{ label: "Home", href: "#home", icon: House }] }}
      header="Dashboard"
    >
      Page content
    </AppShell>,
  );
  expect(screen.getByRole("navigation", { name: "Workspace" })).toBeTruthy();
  expect(screen.getByRole("main").textContent).toBe("Page content");
  expect(screen.getByRole("button", { name: "Open navigation" })).toBeTruthy();
});

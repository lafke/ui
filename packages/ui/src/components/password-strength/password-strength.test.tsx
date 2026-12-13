import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PasswordField, PasswordStrength } from "../..";

const meter = () => screen.getByRole("meter", { name: "Password requirements" });
const type = (value: string) =>
  fireEvent.change(screen.getByLabelText("Password"), { target: { value } });

describe("PasswordStrength", () => {
  it("reports how many rules are met and which", () => {
    render(<PasswordStrength value="abc" />);
    expect(meter().getAttribute("aria-valuenow")).toBe("1");
    expect(meter().getAttribute("aria-valuetext")).toBe("1 of 5 requirements met");
    expect(screen.getByText("A lowercase letter").closest("li")?.hasAttribute("data-met")).toBe(
      true,
    );
  });

  it("never calls a guessable password strong", () => {
    const { container } = render(<PasswordStrength value="Password1!" />);
    expect(meter().getAttribute("aria-valuetext")).toBe("Requirements met");
    expect(container.textContent).not.toMatch(/strong/i);
  });

  it("follows an uncontrolled field, describes it and starts over on reset", async () => {
    render(
      <form>
        <PasswordField label="Password" description="Keep it private." strength />
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByLabelText("Password");
    expect(input.getAttribute("autocomplete")).toBe("new-password");
    const described = input.getAttribute("aria-describedby")!.split(" ");
    expect(described.map((id) => document.getElementById(id)?.textContent).join(" ")).toMatch(
      /Keep it private.*At least 8 characters/,
    );
    type("Abcdef1!");
    expect(meter().getAttribute("aria-valuetext")).toBe("Requirements met");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() =>
      expect(meter().getAttribute("aria-valuetext")).toBe("0 of 5 requirements met"),
    );
  });

  it("dismisses the popover with Escape until the next keystroke", () => {
    const { container } = render(<PasswordField label="Password" strength={{ mode: "popover" }} />);
    const popover = container.querySelector(".lafke-password__popover")!;
    fireEvent.keyDown(screen.getByLabelText("Password"), { key: "Escape" });
    expect(popover.hasAttribute("data-dismissed")).toBe(true);
    type("a");
    expect(popover.hasAttribute("data-dismissed")).toBe(false);
  });
});

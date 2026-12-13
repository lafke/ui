import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PasswordField, passwordRules, passwordStrength, PasswordStrength } from "../..";

const meter = () => screen.getByRole("meter", { name: "Password strength" });
const type = (value: string) =>
  fireEvent.change(screen.getByLabelText("Password"), { target: { value } });

describe("passwordStrength", () => {
  it("checks the default, excluded and custom rules", () => {
    expect(passwordStrength("Abcdef1!").complete).toBe(true);
    expect(passwordStrength("abc").passed).toEqual(["lowercase"]);
    const rules = [
      ...passwordRules({ minLength: 4, specialCharacters: "&@", exclude: ["uppercase"] }),
      { id: "no-space", label: "No spaces", test: (value: string) => !value.includes(" ") },
    ];
    expect(passwordStrength("ab1!", rules).passed).not.toContain("special");
    expect(passwordStrength("ab1@", rules).complete).toBe(true);
  });
});

describe("PasswordStrength", () => {
  it("reports a level and each rule", () => {
    render(<PasswordStrength value="abc" />);
    expect(meter().getAttribute("aria-valuenow")).toBe("1");
    expect(meter().getAttribute("aria-valuetext")).toBe("Weak");
    expect(screen.getByText("A lowercase letter").closest("li")?.hasAttribute("data-met")).toBe(
      true,
    );
  });

  it("follows an uncontrolled field, describes it and starts over on reset", () => {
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
    expect(meter().getAttribute("aria-valuetext")).toBe("Very strong");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(meter().getAttribute("aria-valuetext")).toBe("Empty");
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

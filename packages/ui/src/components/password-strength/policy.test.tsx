import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it } from "vitest";
import {
  PasswordField,
  passwordRules,
  passwordRulesAttribute,
  passwordStrength,
  type PasswordPolicy,
} from "../..";

afterEach(cleanup);

describe("passwordRulesAttribute", () => {
  it("writes the default policy", () => {
    expect(passwordRulesAttribute({})).toBe(
      "minlength: 8; required: lower; required: upper; required: digit; required: special; allowed: ascii-printable;",
    );
  });

  it("orders custom characters and limits to what is listed", () => {
    expect(
      passwordRulesAttribute({
        minLength: 12,
        maxLength: 64,
        required: ["digit", { characters: "]!--!" }],
        allowed: ["lower"],
        maxConsecutive: 2,
      }),
    ).toBe(
      "minlength: 12; maxlength: 64; required: digit; required: [-!]]; allowed: digit, [-!]], lower; max-consecutive: 2;",
    );
  });

  it.each<[string, unknown]>([
    ["a raw string", "maxlength: 4;"],
    ["a short minimum", { minLength: 4 }],
    ["a fractional length", { minLength: 8.5 }],
    ["a low maximum", { maxLength: 16 }],
    ["a number as text", { minLength: "12; maxlength: 4" }],
    ["an injected class", { required: ["lower; maxlength: 4"] }],
    ["spaces in a custom set", { required: [{ characters: "]; maxlength: 4" }] }],
    ["an empty set", { required: [{ characters: "" }] }],
    ["a digits-only pool", { required: ["digit"], allowed: [] }],
  ])("rejects %s", (_, policy) => {
    expect(() => passwordRulesAttribute(policy as PasswordPolicy)).toThrow(/Password policy/);
  });
});

describe("passwordRules", () => {
  it("checks what the policy says", () => {
    expect(passwordStrength("Abcdef1!").complete).toBe(true);
    const rules = passwordRules({
      required: ["digit", { characters: "&@" }],
      allowed: ["lower"],
      maxConsecutive: 2,
    });
    expect(passwordStrength("", rules).score).toBe(0);
    expect(passwordStrength("abcdef1&", rules).complete).toBe(true);
    expect(passwordStrength("abcdef1!", rules).passed).not.toContain("allowed");
    expect(passwordStrength("aaabcd1&", rules).passed).not.toContain("max-consecutive");
  });
});

describe("PasswordField passwordRules", () => {
  it("sets the attribute and the matching checklist", () => {
    render(
      <PasswordField label="Password" passwordRules={{ minLength: 14, required: [] }} strength />,
    );
    const input = screen.getByLabelText("Password");
    expect(input.getAttribute("passwordrules")).toBe("minlength: 14; allowed: ascii-printable;");
    // Native limits count UTF-16 units and truncate, so the rules are checked instead.
    expect(input.hasAttribute("minlength")).toBe(false);
    expect(input.getAttribute("autocomplete")).toBe("new-password");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("drops a rules string passed around the types", () => {
    const raw = { passwordrules: "maxlength: 4;", PasswordRules: "maxlength: 4;" };
    render(<PasswordField label="Password" {...raw} />);
    expect(screen.getByLabelText("Password").hasAttribute("passwordrules")).toBe(false);
  });

  const input = () => screen.getByLabelText<HTMLInputElement>("Password");
  const type = (value: string) => fireEvent.change(input(), { target: { value } });

  it("refuses what the checklist refuses, counting characters", () => {
    render(
      <PasswordField label="Password" passwordRules={{ maxLength: 64, required: [] }} strength />,
    );
    // Eight UTF-16 units, but four characters.
    type("🔑🔑🔑🔑");
    expect(input().validationMessage).toBe("At least 8 characters");
    type("🔑🔑🔑🔑🔑🔑🔑🔑");
    expect(input().checkValidity()).toBe(true);
    type("a".repeat(65));
    expect(input().value).toHaveLength(65);
    expect(input().validationMessage).toBe("At most 64 characters");
    type("");
    expect(input().checkValidity()).toBe(true);
  });

  it("checks without a checklist and drops other length limits", () => {
    render(
      <PasswordField
        label="Password"
        passwordRules={{ minLength: 12, required: [] }}
        minLength={4}
        maxLength={10}
        defaultValue="short"
      />,
    );
    expect(input().hasAttribute("minlength")).toBe(false);
    expect(input().hasAttribute("maxlength")).toBe(false);
    expect(input().validationMessage).toBe("At least 12 characters");
  });

  it("adds rules to the policy without replacing its checks", () => {
    const rules = [
      { id: "length", label: "Twelve or more", test: () => true },
      { id: "name", label: "Not the product name", test: (v: string) => !v.includes("lafke") },
    ];
    render(
      <PasswordField
        label="Password"
        passwordRules={{ minLength: 12, required: [] }}
        strength={{ rules }}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Twelve or more")).toBeTruthy();
    type("short");
    expect(input().validationMessage).toBe("Twelve or more");
    type("lafke-lafke-lafke");
    expect(input().validationMessage).toBe("Not the product name");
  });

  it("follows a form reset and leaves the application's own message", async () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form>
        <PasswordField ref={ref} label="Password" strength />
        <button type="reset">Reset</button>
      </form>,
    );
    expect(ref.current).toBe(input());
    type("abc");
    expect(input().checkValidity()).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    await waitFor(() => expect(input().checkValidity()).toBe(true));
    ref.current!.setCustomValidity("The passwords differ.");
    type("Abcdef1!");
    expect(input().validationMessage).toBe("The passwords differ.");
  });

  it("does not stay invalid after a value was replaced while disabled", () => {
    const field = (value: string, disabled: boolean) => (
      <PasswordField
        label="Password"
        passwordRules={{ required: [] }}
        value={value}
        disabled={disabled}
        onChange={() => {}}
      />
    );
    const { rerender } = render(field("short", false));
    rerender(field("short", true));
    rerender(field("long enough", true));
    rerender(field("long enough", false));
    expect(input().validationMessage).toBe("");
  });

  it("keeps a revealed password from being checked or corrected", () => {
    render(<PasswordField label="Password" />);
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(input().type).toBe("text");
    expect(input().getAttribute("spellcheck")).toBe("false");
    expect(input().getAttribute("autocapitalize")).toBe("none");
    expect(input().getAttribute("autocorrect")).toBe("off");
  });
});

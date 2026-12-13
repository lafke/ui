import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  PasswordField,
  passwordRules,
  passwordRulesAttribute,
  passwordStrength,
  type PasswordPolicy,
} from "../..";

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
    expect(input.getAttribute("minlength")).toBe("14");
    expect(input.getAttribute("autocomplete")).toBe("new-password");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("drops a rules string passed around the types", () => {
    const raw = { passwordrules: "maxlength: 4;", PasswordRules: "maxlength: 4;" };
    render(<PasswordField label="Password" {...raw} />);
    expect(screen.getByLabelText("Password").hasAttribute("passwordrules")).toBe(false);
  });
});

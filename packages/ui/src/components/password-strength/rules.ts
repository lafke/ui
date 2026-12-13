import type { ReactNode } from "react";

export interface PasswordRule {
  id: string;
  label: ReactNode;
  test: (password: string) => boolean;
}

export type DefaultPasswordRuleId = "length" | "lowercase" | "uppercase" | "number" | "special";

export interface PasswordRuleOptions {
  minLength?: number;
  /** The characters that count as special. Defaults to punctuation and symbols. */
  specialCharacters?: string;
  exclude?: DefaultPasswordRuleId[];
}

/** The built-in rules. Add your own `PasswordRule` objects to the result to extend them. */
export function passwordRules({
  minLength = 8,
  specialCharacters,
  exclude = [],
}: PasswordRuleOptions = {}): PasswordRule[] {
  const rules: (PasswordRule & { id: DefaultPasswordRuleId })[] = [
    {
      id: "length",
      label: `At least ${minLength} characters`,
      // Count characters, not UTF-16 units.
      test: (password) => [...password].length >= minLength,
    },
    { id: "lowercase", label: "A lowercase letter", test: (value) => /\p{Ll}/u.test(value) },
    { id: "uppercase", label: "An uppercase letter", test: (value) => /\p{Lu}/u.test(value) },
    { id: "number", label: "A number", test: (value) => /\p{N}/u.test(value) },
    {
      id: "special",
      label: specialCharacters
        ? `A special character (${specialCharacters})`
        : "A special character",
      test: (value) =>
        specialCharacters
          ? [...specialCharacters].some((character) => value.includes(character))
          : /[\p{P}\p{S}]/u.test(value),
    },
  ];
  return rules.filter((rule) => !exclude.includes(rule.id));
}

export interface PasswordStrengthResult {
  /** Ids of the rules that pass. */
  passed: string[];
  score: number;
  total: number;
  complete: boolean;
}

/** The same check the meter draws, for form validation. */
export function passwordStrength(
  password: string,
  rules: PasswordRule[] = passwordRules(),
): PasswordStrengthResult {
  const passed = rules.filter((rule) => rule.test(password)).map((rule) => rule.id);
  return {
    passed,
    score: passed.length,
    total: rules.length,
    complete: rules.length > 0 && passed.length === rules.length,
  };
}

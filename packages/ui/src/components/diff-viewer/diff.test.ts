import { describe, expect, it } from "vitest";
import { diff, diffLines, fold, pair } from "./diff";

const rebuild = (before: string[], after: string[]) => {
  const edits = diff(before, after);
  const side = (skip: string) => edits.filter((e) => e.type !== skip).map((e) => e.value);
  expect(side("insert")).toEqual(before);
  expect(side("delete")).toEqual(after);
  return edits.filter((e) => e.type !== "equal").length;
};

describe("diff", () => {
  it("finds the fewest edits", () => {
    expect(rebuild([..."abcabba"], [..."cbabac"])).toBe(5);
    expect(rebuild([], [..."ab"])).toBe(2);
    expect(rebuild([..."ab"], [])).toBe(2);
    expect(rebuild([..."same"], [..."same"])).toBe(0);
  });

  it("stays right over many random pairs", () => {
    let seed = 1;
    const random = (max: number) => (seed = (seed * 48271) % 2147483647) % max;
    const list = () => Array.from({ length: random(12) }, () => "abc"[random(3)]!);
    for (let i = 0; i < 500; i++) rebuild(list(), list());
  });

  it("gives up on unrelated texts past its limit", () => {
    const list = (prefix: string) => Array.from({ length: 2500 }, (_, i) => prefix + i);
    expect(rebuild(list("a"), list("b"))).toBe(5000);
  });

  it("numbers both sides and marks the words that changed", () => {
    const lines = diffLines("go 1.24\nrequire x v1.0.0\n", "go 1.24\r\nrequire x v1.2.0\r\n");
    expect(lines.map((l) => [l.type, l.old, l.new])).toEqual([
      ["equal", 1, 1],
      ["delete", 2, undefined],
      ["insert", undefined, 2],
    ]);
    expect(lines[2]!.parts?.filter((p) => p.changed).map((p) => p.text)).toEqual(["2"]);
  });

  it("does not mark words in lines with little in common", () => {
    const [removed, added] = diffLines("alpha beta gamma", "return nil");
    expect(removed!.parts).toBeUndefined();
    expect(added!.parts).toBeUndefined();
  });

  it("folds what is far from a change, but never a single line", () => {
    const before = Array.from({ length: 20 }, (_, i) => `line ${i}`);
    const after = before.with(10, "changed");
    const blocks = fold(diffLines(before.join("\n"), after.join("\n")), 3);
    expect(blocks.map((b) => [b.folded, b.lines.length])).toEqual([
      [true, 7],
      [false, 8],
      [true, 6],
    ]);
    expect(fold(diffLines("a\nb\nc", "a\nb\nd"), 1).every((b) => !b.folded)).toBe(true);
  });

  it("puts removals beside additions", () => {
    const rows = pair(diffLines("a\nb\nc", "a\nx\ny\nc"));
    expect(rows.map(([l, r]) => [l?.text, r?.text])).toEqual([
      ["a", "a"],
      ["b", "x"],
      [undefined, "y"],
      ["c", "c"],
    ]);
  });
});

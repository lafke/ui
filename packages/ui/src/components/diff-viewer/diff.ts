/** A run of one sequence turned into another: what stayed, what went and what came. */
export interface Edit {
  type: "equal" | "delete" | "insert";
  value: string;
}

// Past this many edits the two are treated as unrelated, which bounds the memory used.
const limit = 4000;

/** Myers' shortest edit script between two lists of lines or words. */
export function diff(before: string[], after: string[]): Edit[] {
  const n = before.length;
  const m = after.length;
  const max = Math.min(n + m, limit);
  const offset = max + 1;
  const v = new Int32Array(2 * max + 3);
  const trace: Int32Array[] = [];

  for (let d = 0; d <= max; d++) {
    trace.push(v.slice(offset - d - 1, offset + d + 2));
    for (let k = -d; k <= d; k += 2) {
      let x =
        k === -d || (k !== d && v[offset + k - 1]! < v[offset + k + 1]!)
          ? v[offset + k + 1]!
          : v[offset + k - 1]! + 1;
      let y = x - k;
      while (x < n && y < m && before[x] === after[y]) {
        x++;
        y++;
      }
      v[offset + k] = x;
      if (x >= n && y >= m) return backtrack(trace, before, after);
    }
  }
  return [
    ...before.map((value): Edit => ({ type: "delete", value })),
    ...after.map((value): Edit => ({ type: "insert", value })),
  ];
}

function backtrack(trace: Int32Array[], before: string[], after: string[]) {
  const edits: Edit[] = [];
  let x = before.length;
  let y = after.length;
  const keep = () => {
    x--;
    y--;
    edits.push({ type: "equal", value: before[x]! });
  };
  for (let d = trace.length - 1; d > 0; d--) {
    const v = trace[d]!;
    const at = (k: number) => v[d + 1 + k]!;
    const k = x - y;
    const previous = k === -d || (k !== d && at(k - 1) < at(k + 1)) ? k + 1 : k - 1;
    const fromX = at(previous);
    const fromY = fromX - previous;
    while (x > fromX && y > fromY) keep();
    if (x === fromX) edits.push({ type: "insert", value: after[--y]! });
    else edits.push({ type: "delete", value: before[--x]! });
  }
  while (x > 0 && y > 0) keep();
  return edits.reverse();
}

/** A piece of a line, marked when the other side of the change does not have it. */
export interface Part {
  text: string;
  changed: boolean;
}

export interface Line {
  type: Edit["type"];
  text: string;
  /** Its number in the old text. Missing for an added line. */
  old?: number;
  /** Its number in the new text. Missing for a removed line. */
  new?: number;
  /** Set on a line that was rewritten, to show what in it changed. */
  parts?: Part[];
}

function split(text: string) {
  return text ? text.replace(/\r?\n$/, "").split(/\r?\n/) : [];
}

/** Marks the words that differ, unless the two lines have too little in common to compare. */
function compare(removed: Line, added: Line) {
  if (removed.text.length + added.text.length > 4000) return;
  const words = (text: string) => text.match(/[\p{L}\p{N}_]+|\s+|./gu) ?? [];
  const edits = diff(words(removed.text), words(added.text));
  const shared = edits.reduce(
    (sum, edit) => sum + (edit.type === "equal" ? edit.value.trim().length : 0),
    0,
  );
  const longest = Math.max(removed.text.trim().length, added.text.trim().length);
  if (shared < longest * 0.3) return;
  const parts = (skip: Edit["type"]) =>
    edits
      .filter((edit) => edit.type !== skip)
      .reduce<Part[]>((all, edit) => {
        const changed = edit.type !== "equal";
        const last = all.at(-1);
        if (last && last.changed === changed) last.text += edit.value;
        else all.push({ text: edit.value, changed });
        return all;
      }, []);
  removed.parts = parts("insert");
  added.parts = parts("delete");
}

/** The lines of both texts in reading order, with each change's removals before its additions. */
export function diffLines(before: string, after: string): Line[] {
  const lines: Line[] = [];
  let removed: Line[] = [];
  let added: Line[] = [];
  let old = 0;
  let next = 0;
  const flush = () => {
    removed.slice(0, added.length).forEach((line, index) => compare(line, added[index]!));
    for (const line of removed) lines.push(line);
    for (const line of added) lines.push(line);
    removed = [];
    added = [];
  };
  for (const { type, value } of diff(split(before), split(after))) {
    if (type === "delete") removed.push({ type, text: value, old: ++old });
    else if (type === "insert") added.push({ type, text: value, new: ++next });
    else {
      flush();
      lines.push({ type, text: value, old: ++old, new: ++next });
    }
  }
  flush();
  return lines;
}

/** Changed lines with their surroundings, and the stretches in between that can be folded. */
export type Block = { folded: boolean; lines: Line[] };

export function fold(lines: Line[], context: number): Block[] {
  const near = new Array<boolean>(lines.length).fill(false);
  lines.forEach((line, index) => {
    if (line.type === "equal") return;
    const from = Math.max(0, index - context);
    near.fill(true, from, Math.min(lines.length, index + context + 1));
  });
  const blocks: Block[] = [];
  lines.forEach((line, index) => {
    const folded = !near[index];
    const last = blocks.at(-1);
    if (last && last.folded === folded) last.lines.push(line);
    else blocks.push({ folded, lines: [line] });
  });
  // A button in place of a single line would save nothing.
  return blocks.map((block) => (block.lines.length < 2 ? { ...block, folded: false } : block));
}

/** Rows of a side-by-side view: a change's removals sit beside its additions. */
export function pair(lines: Line[]): Array<[Line | undefined, Line | undefined]> {
  const rows: Array<[Line | undefined, Line | undefined]> = [];
  let removed: Line[] = [];
  let added: Line[] = [];
  const flush = () => {
    for (let i = 0; i < Math.max(removed.length, added.length); i++) {
      rows.push([removed[i], added[i]]);
    }
    removed = [];
    added = [];
  };
  for (const line of lines) {
    if (line.type === "delete") removed.push(line);
    else if (line.type === "insert") added.push(line);
    else {
      flush();
      rows.push([line, line]);
    }
  }
  flush();
  return rows;
}

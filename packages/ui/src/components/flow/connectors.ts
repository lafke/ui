type Point = { x: number; y: number; disabled: boolean };
type Ports = { start: Point; end: Point };
export type Connector = { d: string; disabled: boolean };

// Work in flow coordinates so vertical diagrams use the same routing as horizontal ones.
export function measureConnectors(root: HTMLElement, vertical: boolean) {
  const origin = root.getBoundingClientRect();
  const paths: Connector[] = [];
  function point(node: Element, end: boolean): Point {
    const side = end ? "end" : "start";
    const anchor =
      node.querySelector(`[data-flow-anchor="${side}"]`) ??
      node.querySelector('[data-flow-anchor="both"]');
    const box = node.getBoundingClientRect();
    const target =
      node.getAttribute("data-flow") === "node" ? (anchor?.getBoundingClientRect() ?? box) : box;
    return {
      x: vertical
        ? (end ? box.bottom : box.top) - origin.top
        : (end ? box.right : box.left) - origin.left,
      y: vertical
        ? target.left + target.width / 2 - origin.left
        : target.top + target.height / 2 - origin.top,
      disabled: node.hasAttribute("data-disabled"),
    };
  }

  function connect(a: Point, b: Point) {
    const xy = (x: number, y: number) => (vertical ? `${y} ${x}` : `${x} ${y}`);
    const mid = (a.x + b.x) / 2;
    const radius = Math.min(8, Math.abs(b.y - a.y) / 2, Math.max(0, mid - a.x));
    const turn = Math.sign(b.y - a.y) * radius;
    const d = radius
      ? `M${xy(a.x, a.y)} L${xy(mid - radius, a.y)} Q${xy(mid, a.y)} ${xy(mid, a.y + turn)} L${xy(mid, b.y - turn)} Q${xy(mid, b.y)} ${xy(mid + radius, b.y)} L${xy(b.x, b.y)}`
      : `M${xy(a.x, a.y)} L${xy(b.x, b.y)}`;
    paths.push({ d, disabled: a.disabled || b.disabled });
  }

  function visit(element: Element, incoming: boolean, outgoing: boolean): Ports | undefined {
    const kind = element.getAttribute("data-flow");
    if (kind === "node") return { start: point(element, false), end: point(element, true) };
    const children = Array.from(element.children).filter((child) =>
      child.hasAttribute("data-flow"),
    );
    const parallel = kind === "parallel";
    const branches = children.flatMap(
      (child, i) =>
        visit(
          child,
          incoming || (!parallel && i > 0),
          outgoing || (!parallel && i < children.length - 1),
        ) ?? [],
    );
    const first = branches[0];
    if (!first) return;
    if (!parallel) {
      branches.slice(1).forEach((branch, i) => connect(branches[i]!.end, branch.start));
      return { start: first.start, end: branches[branches.length - 1]!.end };
    }
    // Parallel containers reserve padding for each split and join, including nested ones.
    const start = point(element, false);
    const end = point(element, true);
    for (const branch of branches) {
      if (incoming) connect(start, branch.start);
      if (outgoing) connect(branch.end, end);
    }
    return { start, end };
  }
  visit(root, false, false);
  return paths;
}

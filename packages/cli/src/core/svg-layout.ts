import { SaxesParser } from "saxes";

type Box = { x: number; y: number; width: number; height: number };
type Guide = Box & { label?: string };
type Gap = { from: number; to: number; axis: "horizontal" | "vertical"; gapMm: number };

export type PlacedLayout = {
  canvasMm: { width: number; height: number };
  plotsMm: Box[];
  legendsMm: (Guide & { nearestPlot?: { plot: number; gapMm: number } })[];
  plotGaps: Gap[];
  plotInsetsMm?: { top: number; right: number; bottom: number; left: number };
};

type Frame = {
  x: number;
  y: number;
  supported: boolean;
  role: "plot" | "legend" | undefined;
  label: string | undefined;
  box?: Box;
};

const NUMBER = "[-+]?(?:\\d*\\.\\d+|\\d+\\.?\\d*)(?:e[-+]?\\d+)?";
const TRANSLATE = new RegExp(`^translate\\(\\s*(${NUMBER})(?:[ ,]+(${NUMBER}))?\\s*\\)$`, "i");
const RECT = new RegExp(`^M0,0h(${NUMBER})v(${NUMBER})h-(${NUMBER})Z$`, "i");

export function measureSvgLayout(svg: string, widthMm: number): PlacedLayout {
  let viewport: Box | undefined;
  const stack: Frame[] = [];
  const plots: Box[] = [];
  const legends: Guide[] = [];
  const parser = new SaxesParser();
  parser.on("opentag", ({ name, attributes }) => {
    const parent = stack.at(-1);
    if (!parent && name === "svg") {
      const [x, y, width, height] =
        attributes.viewBox
          ?.trim()
          .split(/[\s,]+/)
          .map(Number) ?? [];
      if (
        x !== undefined &&
        y !== undefined &&
        width !== undefined &&
        height !== undefined &&
        [x, y, width, height].every(Number.isFinite) &&
        width > 0 &&
        height > 0
      ) {
        viewport = { x, y, width, height };
      }
    }
    const transform = attributes.transform?.match(TRANSLATE);
    const supported =
      (parent?.supported ?? true) &&
      (!attributes.transform || Boolean(transform)) &&
      name !== "defs" &&
      attributes.display !== "none" &&
      attributes.visibility !== "hidden" &&
      Number(attributes.opacity) !== 0;
    const x = (parent?.x ?? 0) + Number(transform?.[1] ?? 0);
    const y = (parent?.y ?? 0) + Number(transform?.[2] ?? 0);
    const classes = attributes.class?.split(/\s+/) ?? [];
    const role = classes.includes("role-legend")
      ? "legend"
      : classes.includes("role-frame") ||
          (classes.includes("role-scope") && !classes.some((item) => item.endsWith("_pathgroup")))
        ? "plot"
        : undefined;

    if (supported && parent && name === "path" && classes.includes("background")) {
      const outer = stack.at(-2);
      const match = attributes.d?.match(RECT);
      const width = Number(match?.[1]);
      const height = Number(match?.[2]);
      if (outer?.role && width > 0 && height > 0 && width === Number(match?.[3])) {
        // Background paths are direct children of a Vega layout group item.
        const box = { x, y, width, height };
        if (outer.role === "legend") {
          legends.push({ ...box, ...(outer.label ? { label: outer.label } : {}) });
        } else if (!stack.some((frame) => frame.role === "legend")) {
          parent.box = box;
        }
      }
    }
    stack.push({ x, y, role, supported, label: attributes["aria-label"] });
  });
  parser.on("closetag", () => {
    const frame = stack.pop();
    if (frame?.box) plots.push(frame.box);
  });
  parser.write(svg).close();
  if (!viewport) throw new Error("The exported SVG has no measurable viewBox.");
  return placedLayout(viewport, widthMm, plots, legends);
}

function placedLayout(view: Box, widthMm: number, plots: Box[], legends: Guide[]): PlacedLayout {
  const mm = (value: number) => Math.round((value * widthMm * 100) / view.width) / 100;
  const boxMm = (box: Box) => ({
    x: mm(box.x - view.x),
    y: mm(box.y - view.y),
    width: mm(box.width),
    height: mm(box.height),
  });
  const plotGaps: Gap[] = [];
  for (const [i, plot] of plots.entries()) {
    for (const axis of ["horizontal", "vertical"] as const) {
      let nearest: { to: number; gap: number } | undefined;
      for (const [j, other] of plots.entries()) {
        if (i === j) continue;
        const gap = forwardGap(plot, other, axis);
        if (gap !== undefined && (nearest === undefined || gap < nearest.gap)) {
          nearest = { to: j + 1, gap };
        }
      }
      if (nearest) plotGaps.push({ from: i + 1, to: nearest.to, axis, gapMm: mm(nearest.gap) });
    }
  }
  return {
    canvasMm: { width: widthMm, height: mm(view.height) },
    plotsMm: plots.map(boxMm),
    legendsMm: legends.map((legend) => {
      let nearest: { plot: number; gap: number } | undefined;
      for (const [i, plot] of plots.entries()) {
        for (const axis of ["horizontal", "vertical"] as const) {
          const gap = forwardGap(plot, legend, axis) ?? forwardGap(legend, plot, axis);
          if (gap !== undefined && (nearest === undefined || gap < nearest.gap)) {
            nearest = { plot: i + 1, gap };
          }
        }
      }
      return {
        ...boxMm(legend),
        ...(legend.label ? { label: legend.label } : {}),
        ...(nearest ? { nearestPlot: { plot: nearest.plot, gapMm: mm(nearest.gap) } } : {}),
      };
    }),
    plotGaps,
    ...(plots.length > 0
      ? {
          plotInsetsMm: {
            top: mm(Math.min(...plots.map((plot) => plot.y)) - view.y),
            right: mm(view.x + view.width - Math.max(...plots.map((plot) => plot.x + plot.width))),
            bottom: mm(
              view.y + view.height - Math.max(...plots.map((plot) => plot.y + plot.height)),
            ),
            left: mm(Math.min(...plots.map((plot) => plot.x)) - view.x),
          },
        }
      : {}),
  };
}

function forwardGap(a: Box, b: Box, axis: "horizontal" | "vertical"): number | undefined {
  const [start, length, cross, crossLength] =
    axis === "horizontal"
      ? (["x", "width", "y", "height"] as const)
      : (["y", "height", "x", "width"] as const);
  const gap = b[start] - (a[start] + a[length]);
  return gap >= 0 &&
    Math.max(a[cross], b[cross]) < Math.min(a[cross] + a[crossLength], b[cross] + b[crossLength])
    ? gap
    : undefined;
}

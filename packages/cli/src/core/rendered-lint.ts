import { dirname, resolve, sep } from "node:path";
import { loader, None, parse, type Spec, View, logger as vegaLogger } from "vega";
import { compile, type TopLevelSpec } from "vega-lite";
import type { LintIssue } from "./lint";
import { applyThemeToSpec, type JsonObject, type SpecType } from "./spec";
import { getCliTheme } from "./theme";

export type RenderedLintOptions = {
  themeName?: string | undefined;
  widthMm?: number | undefined;
  minFontPt?: number | undefined;
};

const DEFAULT_MIN_FONT_PT = 8;
const LEGEND_HEIGHT_LIMIT = 0.4;
const LEGEND_WIDTH_LIMIT = 0.35;
const AXIS_ROTATION_LIMIT = 45;

type Bounds = { x1: number; y1: number; x2: number; y2: number };
// Subset of Vega's runtime scenegraph; the public View type has no node shape.
type SceneNode = {
  role?: string;
  marktype?: string;
  items?: SceneNode[];
  bounds?: Bounds;
  text?: string | string[];
  angle?: number;
  fontSize?: number;
  opacity?: number;
  fillOpacity?: number;
  strokeOpacity?: number;
  fill?: string;
  stroke?: string;
};

export async function lintRenderedSpec(
  spec: JsonObject,
  specType: SpecType,
  inputPath: string,
  options: RenderedLintOptions,
): Promise<LintIssue[]> {
  let view: View | undefined;
  try {
    const theme = options.themeName ? await getCliTheme(options.themeName) : undefined;
    const themedSpec = theme ? applyThemeToSpec(spec, theme.config) : spec;
    const logger = vegaLogger(None);
    const errors: string[] = [];
    logger.error = (...args) => {
      errors.push(args.map(String).join(" "));
      return logger;
    };
    const vegaSpec =
      specType === "vega-lite"
        ? compile(themedSpec as unknown as TopLevelSpec, { logger }).spec
        : (themedSpec as Spec);
    const dataLoader = loader({ baseURL: `${dirname(resolve(inputPath))}${sep}` });
    // Vega may turn a failed data load into an empty dataset and continue rendering.
    const load = dataLoader.load.bind(dataLoader);
    dataLoader.load = async (uri, opts) => {
      try {
        return await load(uri, opts);
      } catch (error) {
        errors.push(`Could not load ${uri}: ${error instanceof Error ? error.message : error}`);
        throw error;
      }
    };
    view = new View(parse(vegaSpec), { renderer: "none", loader: dataLoader, logger });
    const svg = await view.toSVG();
    if (errors.length > 0) throw new Error(errors.join("; "));

    // Use the exported dimensions, including axes, titles, legends and padding.
    const viewBox = svg.slice(0, svg.indexOf(">")).match(/\bviewBox="([^"]+)"/);
    const [, , width = 0, height = 0] = viewBox?.[1]?.split(/\s+/).map(Number) ?? [];
    if (!(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) {
      throw new Error("The rendered figure has no measurable width or height.");
    }
    const { root } = view.scenegraph() as unknown as { root: SceneNode };
    return measureScene(root, width, height, options);
  } catch (error) {
    return [
      {
        severity: "error",
        ruleId: "rendered-unmeasurable",
        path: "$",
        message: `Could not measure the rendered figure: ${error instanceof Error ? error.message : error}`,
        suggestion: "Check the specification, theme and data paths, then run lint again.",
      },
    ];
  } finally {
    view?.finalize();
  }
}

function measureScene(
  root: SceneNode,
  width: number,
  height: number,
  options: RenderedLintOptions,
): LintIssue[] {
  const issues: LintIssue[] = [];
  const minFontPt = options.minFontPt ?? DEFAULT_MIN_FONT_PT;
  const pointsPerUnit =
    options.widthMm === undefined ? undefined : (options.widthMm / 25.4 / width) * 72;
  let smallest: { pt: number; text: string; path: string } | undefined;
  const warn = (ruleId: string, path: string, message: string, suggestion: string) => {
    issues.push({ severity: "warning", ruleId, path, message, suggestion });
  };

  function visit(node: SceneNode, path: string): void {
    if (node.opacity === 0) return;
    if (node.role === "legend" && node.bounds) {
      const widthShare = (node.bounds.x2 - node.bounds.x1) / width;
      const heightShare = (node.bounds.y2 - node.bounds.y1) / height;
      if (widthShare >= LEGEND_WIDTH_LIMIT || heightShare >= LEGEND_HEIGHT_LIMIT) {
        warn(
          "rendered-legend-large",
          path,
          `Legend spans ${percent(widthShare)} of figure width and ${percent(heightShare)} of figure height.`,
          "Use fewer legend entries, arrange them in columns, or label the series directly.",
        );
      }
    }

    if (node.marktype === "text") {
      const labels = (node.items ?? []).filter(isVisibleText);
      if (node.role === "axis-label") {
        const rotation = labels.reduce((max, label) => Math.max(max, tilt(label.angle ?? 0)), 0);
        if (rotation >= AXIS_ROTATION_LIMIT) {
          warn(
            "rendered-axis-label-rotation",
            path,
            `Axis labels are tilted by up to ${rotation.toFixed(0)}° from horizontal.`,
            "Shorten the labels, use fewer ticks, or swap axes for long category names.",
          );
        }
        const pair = findOverlap(labels);
        if (pair) {
          warn(
            "rendered-axis-label-overlap",
            path,
            `Axis label bounds overlap: ${quoteText(pair[0])} and ${quoteText(pair[1])}.`,
            "Use fewer ticks, shorten the labels, increase spacing, or let Vega omit overlapping labels.",
          );
        }
      }
      if (pointsPerUnit !== undefined) {
        for (const label of labels) {
          const pt = (label.fontSize ?? 11) * pointsPerUnit;
          if (!smallest || pt < smallest.pt) smallest = { pt, text: quoteText(label), path };
        }
      }
    } else if (node.marktype === "group" || node.marktype === undefined) {
      node.items?.forEach((child, index) => {
        const name = child.role ?? child.marktype;
        visit(child, `${path}.items[${index}]${name ? `(${name})` : ""}`);
      });
    }
  }

  visit(root, "scene");
  if (smallest && smallest.pt < minFontPt) {
    warn(
      "rendered-text-too-small",
      smallest.path,
      `Smallest text (${smallest.text}) is ${smallest.pt.toFixed(2)} pt at ${options.widthMm} mm; minimum is ${minFontPt} pt.`,
      "Increase text sizes relative to the canvas, simplify the layout, or use a wider placement.",
    );
  }
  return issues;
}

function isVisibleText(node: SceneNode): boolean {
  const text = Array.isArray(node.text) ? node.text.join(" ") : String(node.text ?? "");
  return (
    node.opacity !== 0 &&
    Boolean((node.fill && node.fillOpacity !== 0) || (node.stroke && node.strokeOpacity !== 0)) &&
    (node.fontSize ?? 11) > 0 &&
    text.trim().length > 0
  );
}

function findOverlap(labels: SceneNode[]): [SceneNode, SceneNode] | undefined {
  const sorted = labels.flatMap((label) => (label.bounds ? [{ label, ...label.bounds }] : []));
  sorted.sort((a, b) => a.x1 - b.x1);
  for (const [index, a] of sorted.entries()) {
    for (let j = index + 1; j < sorted.length; j++) {
      const b = sorted[j];
      if (!b || b.x1 >= a.x2) break;
      if (Math.min(a.y2, b.y2) > Math.max(a.y1, b.y1)) return [a.label, b.label];
    }
  }
  return undefined;
}

function quoteText(node: SceneNode): string {
  const text = Array.isArray(node.text) ? node.text.join(" ") : String(node.text ?? "");
  return JSON.stringify(text.length > 48 ? `${text.slice(0, 47)}…` : text);
}

function tilt(angle: number): number {
  const absolute = Math.abs(angle) % 180;
  return Math.min(absolute, 180 - absolute);
}

function percent(value: number): string {
  return `${(value * 100).toFixed(0)}%`;
}

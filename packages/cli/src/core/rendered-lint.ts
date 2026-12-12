import { dirname, resolve, sep } from "node:path";
import { loader, None, parse, type Spec, View, logger as vegaLogger } from "vega";
import { compile, type TopLevelSpec } from "vega-lite";
import type { LintIssue } from "./lint";
import { DEFAULT_MIN_FONT_PT } from "./placement-profiles";
import { applyThemeToSpec, type JsonObject, type SpecType } from "./spec";
import { measureSvgLayout, type PlacedLayout } from "./svg-layout";
import { measureSvgText, renderSvgForMeasurement } from "./svg-text-size";
import { getCliTheme } from "./theme";

export type RenderedLintOptions = {
  themeName?: string | undefined;
  widthMm?: number | undefined;
  minFontPt?: number | undefined;
  layout?: boolean | undefined;
};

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
  orient?: string;
  shape?: string;
  size?: number;
  strokeWidth?: number;
  strokeDash?: number[];
  strokeDashOffset?: number;
  strokeCap?: string;
  datum?: { type?: string; index?: number; value?: unknown; scales?: Record<string, unknown> };
};

export async function lintRenderedSpec(
  spec: JsonObject,
  specType: SpecType,
  inputPath: string,
  options: RenderedLintOptions,
): Promise<LintIssue[]> {
  return (await inspectRenderedSpec(spec, specType, inputPath, options)).issues;
}

export async function inspectRenderedSpec(
  spec: JsonObject,
  specType: SpecType,
  inputPath: string,
  options: RenderedLintOptions,
): Promise<{ issues: LintIssue[]; layout?: PlacedLayout }> {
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
    const issues = measureScene(root, width, height, legendScaleSources(vegaSpec));
    if (options.widthMm !== undefined) {
      const exported = await renderSvgForMeasurement(themedSpec, specType, inputPath);
      const smallest = measureSvgText(exported, options.widthMm);
      const minFontPt = options.minFontPt ?? DEFAULT_MIN_FONT_PT;
      if (smallest && smallest.pt < minFontPt) {
        issues.push({
          severity: "warning",
          ruleId: "rendered-text-too-small",
          path: "$",
          message: `Smallest text (${JSON.stringify(smallest.text)}) is ${smallest.pt.toFixed(2)} pt at ${options.widthMm} mm; minimum is ${minFontPt} pt.`,
          suggestion:
            "Increase text sizes relative to the canvas, simplify the layout, or use a wider placement.",
        });
      }
      if (options.layout) return { issues, layout: measureSvgLayout(exported, options.widthMm) };
    }
    return { issues };
  } catch (error) {
    return {
      issues: [
        {
          severity: "error",
          ruleId: "rendered-unmeasurable",
          path: "$",
          message: `Could not measure the rendered figure: ${error instanceof Error ? error.message : error}`,
          suggestion: "Check the specification, theme and data paths, then run lint again.",
        },
      ],
    };
  } finally {
    view?.finalize();
  }
}

function measureScene(
  root: SceneNode,
  width: number,
  height: number,
  scaleSources: Map<string, string | undefined>,
): LintIssue[] {
  const issues: LintIssue[] = [];
  const legendGroups = new Map<string, { title: string; panels: Map<string, string> }>();
  const warn = (ruleId: string, path: string, message: string, suggestion: string) => {
    issues.push({ severity: "warning", ruleId, path, message, suggestion });
  };

  function visit(node: SceneNode, path: string, parentPath = ""): void {
    if (node.opacity === 0) return;
    if (node.role === "legend" && node.bounds) {
      const widthShare = (node.bounds.x2 - node.bounds.x1) / width;
      const heightShare = (node.bounds.y2 - node.bounds.y1) / height;
      const orient = node.items?.[0]?.orient;
      const horizontal = orient === "top" || orient === "bottom";
      if (heightShare >= LEGEND_HEIGHT_LIMIT || (!horizontal && widthShare >= LEGEND_WIDTH_LIMIT)) {
        warn(
          "rendered-legend-large",
          path,
          `Legend spans ${percent(widthShare)} of figure width and ${percent(heightShare)} of figure height.`,
          "Use fewer legend entries, arrange them in columns, or label the series directly.",
        );
      }
      const legend = symbolLegendSignature(node, scaleSources);
      if (legend) {
        const group = legendGroups.get(legend.key) ?? { title: legend.title, panels: new Map() };
        if (!group.panels.has(parentPath)) group.panels.set(parentPath, path);
        legendGroups.set(legend.key, group);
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
    } else if (node.marktype === "group" || node.marktype === undefined) {
      node.items?.forEach((child, index) => {
        const name = child.role ?? child.marktype;
        visit(child, `${path}.items[${index}]${name ? `(${name})` : ""}`, path);
      });
    }
  }

  visit(root, "scene");
  for (const { title, panels } of legendGroups.values()) {
    const [first, duplicate] = panels.values();
    if (first !== undefined && duplicate !== undefined) {
      warn(
        "rendered-legend-repeated",
        duplicate,
        `Legend ${JSON.stringify(title)} repeats across ${panels.size} panels with the same entries and symbol styles (first at ${first}).`,
        "If the keys describe the same series across panels, use one shared legend.",
      );
    }
  }
  return issues;
}

function legendScaleSources(spec: Spec): Map<string, string | undefined> {
  const sources = new Map<string, string | undefined>();
  function visit(scope: Pick<Spec, "scales" | "marks">): void {
    for (const scale of scope.scales ?? []) {
      const domain = scale.domain;
      const field =
        domain && !Array.isArray(domain) && "field" in domain ? domain.field : undefined;
      // An explicit domain gives no field provenance. Compare only instances of
      // the very same scale definition (e.g. a scale repeated by faceting).
      const identity = typeof field === "string" ? ["field", field] : ["scale", scale.name];
      sources.set(
        scale.name,
        sources.has(scale.name) ? undefined : JSON.stringify([scale.type, identity]),
      );
    }
    for (const mark of scope.marks ?? []) {
      if (mark.type === "group") visit(mark);
    }
  }
  visit(spec);
  return sources;
}

function symbolLegendSignature(
  node: SceneNode,
  scaleSources: Map<string, string | undefined>,
): { key: string; title: string } | undefined {
  const [legend, ...rest] = node.items ?? [];
  if (!legend || rest.length > 0 || legend.opacity === 0 || legend.datum?.type !== "symbol") {
    return undefined;
  }
  const channels = Object.entries(legend.datum.scales ?? {}).sort(([a], [b]) => a.localeCompare(b));
  const sources = channels.map(([channel, name]) => [
    channel,
    typeof name === "string" ? scaleSources.get(name) : undefined,
  ]);
  if (sources.length === 0 || sources.some(([, source]) => source === undefined)) return undefined;
  const titles: string[] = [];
  const labels = new Map<number, { text: SceneNode["text"]; value: string | number | boolean }>();
  const symbols = new Map<number, unknown[]>();
  let incomplete = false;

  function collect(mark: SceneNode): void {
    if (mark.role === "legend-symbol" || mark.role === "legend-label") {
      for (const item of mark.items ?? []) {
        const index = item.datum?.index;
        if (index === undefined || mark.opacity === 0 || item.opacity === 0) {
          incomplete = true;
          continue;
        }
        if (mark.role === "legend-symbol") {
          symbols.set(index, [
            item.shape,
            item.size,
            item.fill,
            item.stroke,
            item.strokeWidth,
            item.strokeDash,
            item.strokeDashOffset,
            item.strokeCap,
            item.opacity,
            item.fillOpacity,
            item.strokeOpacity,
          ]);
        } else {
          const value = item.datum?.value;
          if (
            !isVisibleText(item) ||
            (typeof value !== "string" && typeof value !== "number" && typeof value !== "boolean")
          ) {
            incomplete = true;
          } else {
            labels.set(index, { text: item.text, value });
          }
        }
      }
    } else if (mark.role === "legend-title") {
      for (const item of mark.items ?? []) {
        if (isVisibleText(item)) {
          titles.push(Array.isArray(item.text) ? item.text.join(" ") : String(item.text));
        }
      }
    } else {
      mark.items?.forEach(collect);
    }
  }

  collect(legend);
  const [title] = titles;
  if (
    incomplete ||
    !title ||
    titles.length !== 1 ||
    labels.size === 0 ||
    labels.size !== symbols.size
  ) {
    return undefined;
  }
  const entries = [...labels.entries()].sort(([a], [b]) => a - b);
  if (entries.some(([index]) => !symbols.has(index))) return undefined;
  return {
    title,
    key: JSON.stringify([
      title,
      sources,
      entries.map(([index, label]) => [label, symbols.get(index)]),
    ]),
  };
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

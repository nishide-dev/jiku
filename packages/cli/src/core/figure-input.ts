import { dirname, extname, resolve } from "node:path";
import { parseDocument } from "yaml";
import { JikuError } from "./errors";
import { inferVegaLiteSpec, type VegaLiteFieldType } from "./infer";
import { getPlacementProfile } from "./placement-profiles";
import { type JsonObject, loadJsonSpec } from "./spec";

export type FigurePlacement = { name: string; widthMm: number; minFontPt: number };

type FigureInput = { spec: JsonObject; themeName?: string; placement?: FigurePlacement };

export function isFigureFile(path: string): boolean {
  return /\.ya?ml$/i.test(path);
}

export async function loadFigureInput(path: string): Promise<FigureInput> {
  if (!isFigureFile(path)) return { spec: await loadJsonSpec(path) };
  try {
    return await loadYamlFigure(resolve(path));
  } catch (error) {
    throw new JikuError(
      `Invalid figure file ${path}: ${error instanceof Error ? error.message : error}`,
    );
  }
}

async function loadYamlFigure(path: string): Promise<FigureInput> {
  const document = parseDocument(await Bun.file(path).text(), { stringKeys: true });
  const error = document.errors[0] ?? document.warnings[0];
  if (error) throw error;
  const figure = object(document.toJS({ maxAliasCount: 0 }), "$", [
    "version",
    "data",
    "chart",
    "encoding",
    "theme",
    "placement",
    "width",
    "height",
    "title",
    "points",
  ]);
  if (figure.version !== 1) throw new JikuError("version must be 1.");
  const chart = figure.chart;
  if (chart !== "line" && chart !== "scatter" && chart !== "bar") {
    throw new JikuError("chart must be line, scatter, or bar.");
  }
  if (figure.points !== undefined && (chart !== "line" || typeof figure.points !== "boolean")) {
    throw new JikuError("points must be a boolean and is only supported for line charts.");
  }

  const encoding = object(figure.encoding, "encoding", ["x", "y", "color"]);
  const x = channel(encoding.x, "encoding.x");
  const y = channel(encoding.y, "encoding.y");
  const color =
    encoding.color === undefined ? undefined : channel(encoding.color, "encoding.color");
  const data = text(figure.data, "data");
  if (!/\.(csv|json)$/i.test(data)) throw new JikuError("data must name a local CSV or JSON file.");
  const theme = text(figure.theme, "theme");
  const placementName = text(figure.placement, "placement");
  const placement = { name: placementName, ...getPlacementProfile(placementName) };
  const dir = dirname(path);
  const { spec } = await inferVegaLiteSpec({
    inputPath: resolve(dir, data),
    specOutputPath: path,
    chart,
    xField: x.field,
    yField: y.field,
    colorField: color?.field,
    xType: x.type,
    yType: y.type,
    colorType: color?.type,
    title: figure.title === undefined ? undefined : text(figure.title, "title"),
    width: dimension(figure.width, "width"),
    height: dimension(figure.height, "height"),
  });
  const generated = spec.encoding as Record<string, JsonObject>;
  for (const [name, field] of Object.entries({ x, y, color })) {
    if (field) generated[name] = { ...generated[name], title: field.title ?? field.field };
  }
  if (figure.points === true) spec.mark = { type: "line", point: true };
  if (color?.legend && generated.color) generated.color.legend = color.legend;
  return { spec, themeName: extname(theme) === ".json" ? resolve(dir, theme) : theme, placement };
}

function object(value: unknown, path: string, keys: string[]): JsonObject {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new JikuError(`${path} must be a mapping.`);
  }
  for (const key of Object.keys(value)) {
    if (!keys.includes(key)) throw new JikuError(`Unknown key ${path}.${key}.`);
  }
  return value as JsonObject;
}

function text(value: unknown, path: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new JikuError(`${path} must be a non-empty string.`);
  }
  return value;
}

function dimension(value: unknown, path: string): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    throw new JikuError(`${path} must be a positive integer.`);
  }
  return value;
}

function channel(
  value: unknown,
  path: string,
): {
  field: string;
  type?: VegaLiteFieldType;
  title?: string;
  legend?: JsonObject;
} {
  const keys =
    path === "encoding.color" ? ["field", "type", "title", "legend"] : ["field", "type", "title"];
  const entry = object(value, path, keys);
  const field = text(entry.field, `${path}.field`);
  const type = entry.type;
  if (
    type !== undefined &&
    type !== "quantitative" &&
    type !== "nominal" &&
    type !== "ordinal" &&
    type !== "temporal"
  ) {
    throw new JikuError(`${path}.type must be quantitative, nominal, ordinal, or temporal.`);
  }
  return {
    field,
    ...(type !== undefined ? { type } : {}),
    ...(entry.title !== undefined ? { title: text(entry.title, `${path}.title`) } : {}),
    ...(entry.legend !== undefined ? { legend: colorLegend(entry.legend) } : {}),
  };
}

function colorLegend(value: unknown): JsonObject {
  const legend = object(value, "encoding.color.legend", ["orient"]);
  const orient = text(legend.orient, "encoding.color.legend.orient");
  const positions = [
    "left",
    "right",
    "top",
    "bottom",
    "top-left",
    "top-right",
    "bottom-left",
    "bottom-right",
  ];
  if (!positions.includes(orient)) {
    throw new JikuError(`encoding.color.legend.orient must be one of: ${positions.join(", ")}.`);
  }
  return { orient };
}

import { randomBytes } from "node:crypto";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { renderWithExternalVegaCli } from "../backends/external-vega-cli";
import { type FigurePlacement, loadFigureInput } from "./figure-input";
import type { RenderFormat } from "./render-format";
import { applyThemeToSpec, detectSpecType, type JsonObject, type SpecType } from "./spec";
import { getCliTheme } from "./theme";

export type { RenderFormat } from "./render-format";

export type RenderRequest = {
  inputPath: string;
  outputPath: string;
  format: RenderFormat;
  scale?: number | undefined;
  themeName?: string | undefined;
};

export type RenderResult = {
  outputPath: string;
  warnings: string[];
  figure?: { placement: FigurePlacement; themeName: string | undefined };
};

export async function renderChart(request: RenderRequest): Promise<RenderResult> {
  const { spec, placement, themeName: figureTheme } = await loadFigureInput(request.inputPath);
  const specType = detectSpecType(spec);
  const themeName = request.themeName ?? figureTheme;
  const theme = themeName ? await getCliTheme(themeName) : undefined;
  const renderedSpec = theme ? applyThemeToSpec(spec, theme.config) : spec;

  await renderPreparedSpec(renderedSpec, specType, request);

  return {
    outputPath: request.outputPath,
    warnings: [],
    ...(placement ? { figure: { placement, themeName } } : {}),
  };
}

export async function renderPreparedSpec(
  spec: JsonObject,
  specType: SpecType,
  request: Omit<RenderRequest, "themeName">,
): Promise<void> {
  await mkdir(dirname(request.outputPath), { recursive: true });

  const specDirectory = dirname(resolve(request.inputPath));
  const tempSpecPath = join(
    specDirectory,
    `.jiku-render-${randomBytes(8).toString("hex")}.${specType === "vega-lite" ? "vl" : "vg"}.json`,
  );

  await writeFile(tempSpecPath, `${JSON.stringify(spec, null, 2)}\n`, "utf8");

  try {
    await renderWithExternalVegaCli({
      specType,
      inputPath: tempSpecPath,
      outputPath: request.outputPath,
      format: request.format,
      scale: request.scale,
    });
  } finally {
    await rm(tempSpecPath, { force: true });
  }
}

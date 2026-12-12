import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SaxesParser } from "saxes";
import { renderPreparedSpec } from "./render";
import type { JsonObject, SpecType } from "./spec";

export async function measureExportedText(
  spec: JsonObject,
  specType: SpecType,
  inputPath: string,
  widthMm: number,
): Promise<{ pt: number; text: string } | undefined> {
  const workspace = await mkdtemp(join(tmpdir(), "jiku-rendered-lint-"));
  try {
    const outputPath = join(workspace, "figure.svg");
    await renderPreparedSpec(spec, specType, { inputPath, outputPath, format: "svg" });
    return measureSvgText(await Bun.file(outputPath).text(), widthMm);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
}

// Vega emits explicit font sizes in SVG user units. Measure the same artifact
// as render because canvas/font metrics can differ in the bundled lint runtime.
export function measureSvgText(
  svg: string,
  widthMm: number,
): { pt: number; text: string } | undefined {
  let width = 0;
  const hidden: boolean[] = [];
  let active: { size: number; text: string } | undefined;
  let smallest: { size: number; text: string } | undefined;
  const parser = new SaxesParser();
  parser.on("opentag", ({ name, attributes }) => {
    if (hidden.length === 0 && name === "svg") {
      width = Number(attributes.viewBox?.trim().split(/[\s,]+/)[2]);
    }
    hidden.push(
      hidden.at(-1) === true ||
        name === "defs" ||
        attributes.visibility === "hidden" ||
        attributes.display === "none" ||
        Number(attributes.opacity) === 0,
    );
    if (name === "text") {
      const size = Number((attributes["font-size"] ?? "").replace(/px$/, ""));
      active = !hidden.at(-1) && Number.isFinite(size) && size > 0 ? { size, text: "" } : undefined;
    }
  });
  parser.on("text", (text) => {
    if (active && !hidden.at(-1)) active.text += text;
  });
  parser.on("closetag", ({ name }) => {
    if (name === "text") {
      if (active?.text.trim() && (!smallest || active.size < smallest.size)) smallest = active;
      active = undefined;
    }
    hidden.pop();
  });
  parser.write(svg).close();

  if (!Number.isFinite(width) || width <= 0) {
    throw new Error("The exported SVG has no measurable width.");
  }
  if (!smallest) return undefined;
  const text = smallest.text.trim();
  return {
    pt: (smallest.size * widthMm * 72) / (25.4 * width),
    text: text.length > 48 ? `${text.slice(0, 47)}…` : text,
  };
}

#!/usr/bin/env bun

import { listThemes } from "../packages/themes/src/index.ts";
import { publicationFigures, themeComparisonSpec } from "./gallery-cases";

const CLI = ["bun", "run", "packages/cli/src/index.ts"];
const GALLERY = "docs/assets/gallery";

async function jiku(...args: string[]): Promise<void> {
  const proc = Bun.spawn([...CLI, ...args], { stdout: "inherit", stderr: "inherit" });
  if ((await proc.exited) !== 0) throw new Error(`Gallery command failed: ${args.join(" ")}`);
}

for (const figure of publicationFigures) {
  const options = "theme" in figure ? ["--theme", figure.theme] : [];
  const placement = "placement" in figure ? ["--rendered", "--placement", figure.placement] : [];
  await jiku("lint", figure.spec, ...placement, ...options, "--strict");
}

if (process.argv.includes("--check")) process.exit(0);

for (const figure of publicationFigures) {
  const options = "theme" in figure ? ["--theme", figure.theme] : [];
  await jiku(
    "render",
    figure.spec,
    ...options,
    "--scale",
    "2",
    "--out",
    `${GALLERY}/examples/${figure.name}.png`,
  );
}

for (const theme of listThemes()) {
  await jiku(
    "render",
    themeComparisonSpec,
    "--theme",
    theme.name,
    "--scale",
    "2",
    "--out",
    `${GALLERY}/themes/${theme.name}.png`,
  );
}

#!/usr/bin/env bun

import { listThemes } from "../packages/themes/src/index.ts";
import { themeComparisonSpec } from "./gallery-cases";

const outDir = "examples/theme-samples";

for (const theme of listThemes()) {
  const out = `${outDir}/${theme.name}.svg`;
  console.log(`Rendering ${theme.name} -> ${out}`);

  const proc = Bun.spawn(
    [
      "bun",
      "run",
      "packages/cli/src/index.ts",
      "render",
      themeComparisonSpec,
      "--theme",
      theme.name,
      "--format",
      "svg",
      "--out",
      out,
    ],
    { stdout: "inherit", stderr: "inherit" },
  );

  if ((await proc.exited) !== 0) {
    process.exit(1);
  }
}

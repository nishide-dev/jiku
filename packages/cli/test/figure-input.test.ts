import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { loadFigureInput } from "../src/core/figure-input";
import { lintSpec } from "../src/core/lint";

const figure = resolve(import.meta.dir, "../../../examples/training-curve/figure.jiku.yaml");

test("one YAML figure supplies the data, theme and placement to lint and render", async () => {
  const input = await loadFigureInput(figure);
  expect(input.spec).toMatchObject({
    data: { url: "data.csv" },
    mark: { type: "line", point: true },
    encoding: {
      y: { field: "f1", title: "F1" },
      color: { legend: { orient: "bottom-right" } },
    },
  });
  expect((await lintSpec({ inputPath: figure })).issues).toEqual([]);
  const narrower = await lintSpec({ inputPath: figure, rendered: { widthMm: 40 } });
  expect(narrower.issues).toContainEqual(
    expect.objectContaining({
      ruleId: "rendered-text-too-small",
      message: expect.stringContaining("at 40 mm"),
    }),
  );

  const temp = await mkdtemp(join(tmpdir(), "jiku-yaml-"));
  try {
    const out = join(temp, "training.svg");
    const result = Bun.spawnSync([
      "bun",
      resolve(import.meta.dir, "../src/index.ts"),
      "render",
      figure,
      "--out",
      out,
    ]);
    expect(result.stderr.toString()).toBe("");
    expect(result.exitCode).toBe(0);
    expect(await Bun.file(out).text()).toContain("Training F1");
    expect(await Bun.file(join(temp, "training.meta.json")).json()).toMatchObject({
      theme: "paper-compact",
      placement: { name: "paper-single", widthMm: 85, minFontPt: 8 },
    });
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test("lint reports ambiguous or unsupported YAML as a figure error", async () => {
  const temp = await mkdtemp(join(tmpdir(), "jiku-yaml-"));
  try {
    const inputPath = join(temp, "invalid.yml");
    for (const source of [
      "version: 1\nversion: 2\n",
      "version: 2\n",
      "version: 1\ncolour: paper-clean\n",
    ]) {
      await Bun.write(inputPath, source);
      const result = await lintSpec({ inputPath });
      expect(result.errorCount).toBe(1);
      expect(result.issues[0]?.ruleId).toBe("figure-invalid");
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

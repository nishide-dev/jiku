import { expect, test } from "bun:test";
import { resolve } from "node:path";
import { Command } from "commander";
import { registerLintCommand } from "../src/commands/lint";
import { lintRenderedSpec } from "../src/core/rendered-lint";

const themeName = "paper-clean";
const rotation = "rendered-axis-label-rotation";
const overlap = "rendered-axis-label-overlap";
const largeLegend = "rendered-legend-large";
const smallText = "rendered-text-too-small";
const ruleIds = (issues: Awaited<ReturnType<typeof lintRenderedSpec>>) =>
  issues.map((issue) => issue.ruleId);

async function gallery(name: string) {
  const path = resolve(import.meta.dir, `../../../examples/${name}/chart.vl.json`);
  return { path, spec: await Bun.file(path).json() };
}

test("ablation chart loses its rotation warning after moving long labels to the y axis", async () => {
  const { path, spec } = await gallery("ablation-bar");
  const before = ruleIds(await lintRenderedSpec(spec, "vega-lite", path, { themeName }));
  expect(before).toContain(rotation);
  expect(before).not.toContain(smallText);

  const { x, y, color } = spec.encoding;
  const revised = { ...spec, encoding: { x: y, y: x, color } };
  expect(await lintRenderedSpec(revised, "vega-lite", path, { themeName })).toEqual([]);
});

test("Pareto legend warning clears with three explicit size keys", async () => {
  const { path, spec } = await gallery("pareto-frontier");
  const before = await lintRenderedSpec(spec, "vega-lite", path, { themeName, widthMm: 85 });
  expect(ruleIds(before)).toContain(largeLegend);
  expect(ruleIds(before)).toContain(smallText);

  spec.layer[1].encoding.size.legend = { title: "Parameters (B)", values: [2, 6, 12] };
  const after = await lintRenderedSpec(spec, "vega-lite", path, { themeName, widthMm: 85 });
  expect(ruleIds(after)).toEqual([smallText]);
});

test("multipanel text is sized against the whole placed figure", async () => {
  const { path, spec } = await gallery("multipanel-paper-figure");
  const options = { themeName, widthMm: 180 };
  const before = ruleIds(await lintRenderedSpec(spec, "vega-lite", path, options));
  expect(before).toContain(rotation);
  expect(before).toContain(smallText);

  spec.hconcat[1].encoding.x.axis = { labelAngle: 0, labelLimit: 45 };
  spec.config = {
    axis: { labelFontSize: 18, titleFontSize: 18 },
    legend: { labelFontSize: 18, titleFontSize: 18 },
    title: { fontSize: 18 },
  };
  const after = ruleIds(await lintRenderedSpec(spec, "vega-lite", path, options));
  expect(after).toEqual([]);
});

test("axis labels hidden by Vega's overlap policy do not produce false overlaps", async () => {
  const spec = {
    width: 145,
    data: {
      values: ["First category", "Second category", "Third category"].map((category) => ({
        category,
      })),
    },
    mark: "point",
    encoding: {
      x: { field: "category", type: "nominal", axis: { labelAngle: 0, labelOverlap: false } },
    },
  };
  const measure = async () => ruleIds(await lintRenderedSpec(spec, "vega-lite", "chart.json", {}));
  expect(await measure()).toContain(overlap);
  spec.encoding.x.axis.labelOverlap = true;
  expect(await measure()).toEqual([]);
});

test("native Vega uses the exported width including padding in point conversion", async () => {
  const spec = {
    width: 100,
    height: 50,
    padding: 10,
    marks: [
      {
        type: "text",
        encode: { enter: { text: { value: "Test" }, fontSize: { value: 10 } } },
      },
    ],
  };
  const measure = (minFontPt: number) =>
    lintRenderedSpec(spec, "vega", "chart.json", { widthMm: 25.4, minFontPt });
  expect((await measure(7))[0]?.message).toContain('"Test") is 6.00 pt');
  expect(await measure(6)).toEqual([]);
});

test("failed external data loads are reported as measurement errors", async () => {
  const { path, spec } = await gallery("ablation-bar");
  spec.data.url = "missing-rendered-lint-test-data.csv";
  const issues = await lintRenderedSpec(spec, "vega-lite", path, {});
  expect(issues).toEqual([
    expect.objectContaining({ severity: "error", ruleId: "rendered-unmeasurable" }),
  ]);
});

test("standalone lint rejects misplaced or invalid rendered options", async () => {
  for (const [args, message] of [
    [["--width-mm", "85"], "require --rendered"],
    [["--rendered", "--min-font-pt", "8"], "requires --width-mm"],
    [["--rendered", "--width-mm", "0"], "must be a positive number"],
  ] as const) {
    const program = new Command();
    registerLintCommand(program);
    await expect(
      program.parseAsync(["lint", "chart.vl.json", ...args], { from: "user" }),
    ).rejects.toThrow(message);
  }
});

import { expect, test } from "bun:test";
import { resolve } from "node:path";
import { Command } from "commander";
import { registerLintCommand } from "../src/commands/lint";
import { lintSpec } from "../src/core/lint";
import { lintRenderedSpec } from "../src/core/rendered-lint";
import { measureSvgText } from "../src/core/svg-text-size";

const themeName = "paper-clean";
const rotation = "rendered-axis-label-rotation";
const overlap = "rendered-axis-label-overlap";
const largeLegend = "rendered-legend-large";
const repeatedLegend = "rendered-legend-repeated";
const smallText = "rendered-text-too-small";
const ruleIds = (issues: Awaited<ReturnType<typeof lintRenderedSpec>>) =>
  issues.map((issue) => issue.ruleId);

async function gallery(name: string, filename = "chart.vl.json") {
  const path = resolve(import.meta.dir, `../../../examples/${name}/${filename}`);
  return { path, spec: await Bun.file(path).json() };
}

test("the ablation gallery clears the bar layout's warnings at 85 mm", async () => {
  const { path, spec } = await gallery("ablation-bar");
  const options = { themeName, widthMm: 85 };
  const before = ruleIds(await lintRenderedSpec(spec, "vega-lite", path, options));
  expect(before).toContain(rotation);
  expect(before).toContain(smallText);

  const revised = await gallery("ablation-bar", "gallery.vl.json");
  expect(await lintRenderedSpec(revised.spec, "vega-lite", revised.path, options)).toEqual([]);
});

test("the published Pareto gallery clears the default layout's warnings at 85 mm", async () => {
  const { path, spec } = await gallery("pareto-frontier");
  const autoLayout = structuredClone(spec);
  autoLayout.width = 360;
  delete autoLayout.config;
  delete autoLayout.layer[1].encoding.size.legend;
  const options = { themeName, widthMm: 85 };
  const before = await lintRenderedSpec(autoLayout, "vega-lite", path, options);
  expect(ruleIds(before)).toContain(largeLegend);
  expect(ruleIds(before)).toContain(smallText);

  expect(await lintRenderedSpec(spec, "vega-lite", path, options)).toEqual([]);
});

test("the multipanel gallery is legible at its double-column width", async () => {
  const { path, spec } = await gallery("multipanel-paper-figure");
  const narrow = await lintRenderedSpec(spec, "vega-lite", path, { themeName, widthMm: 85 });
  expect(ruleIds(narrow)).toEqual([smallText]);
  expect(await lintRenderedSpec(spec, "vega-lite", path, { themeName, widthMm: 180 })).toEqual([]);
});

test("placed layout separates plot frames from legend internals", async () => {
  const { path } = await gallery("multipanel-paper-figure");
  const result = await lintSpec({
    inputPath: path,
    rendered: { layout: true, widthMm: 180, themeName },
  });
  expect(result.issues).toEqual([]);
  expect(result.layout?.canvasMm.width).toBe(180);
  expect(result.layout?.plotsMm).toHaveLength(3);
  expect(result.layout?.legendsMm).toHaveLength(2);
  expect(result.layout?.plotGaps).toMatchObject([
    { from: 1, to: 2, axis: "horizontal" },
    { from: 2, to: 3, axis: "horizontal" },
  ]);
  expect(result.layout?.plotGaps[0]?.gapMm).toBeGreaterThan(result.layout?.plotGaps[1]?.gapMm ?? 0);
});

test("layout reports sparse and square plots without adding new lint warnings", async () => {
  const { path: pareto } = await gallery("pareto-frontier");
  const heatmap = resolve(
    import.meta.dir,
    "../../../research/paper-figure-benchmark/cases/multipanel-kornblith-similarity/revised.vl.json",
  );
  for (const [inputPath, widthMm, count] of [
    [pareto, 85, 1],
    [heatmap, 180, 2],
  ] as const) {
    const rendered = { widthMm, themeName };
    const normal = await lintSpec({ inputPath, rendered });
    const reported = await lintSpec({ inputPath, rendered: { ...rendered, layout: true } });
    expect(reported.layout?.plotsMm).toHaveLength(count);
    expect(reported.issues).toEqual(normal.issues);
  }
});

test("wide top and bottom legends do not warn based on width alone", async () => {
  for (const orient of ["top", "bottom"]) {
    const { data, ...chart } = legendPanel(["#663399", "#005D5D"]);
    chart.encoding.color.legend.orient = orient;
    chart.encoding.color.legend.columns = 2;
    expect(await lintRenderedSpec({ data, ...chart }, "vega-lite", "chart.json", {})).toEqual([]);
  }
});

test("repeated legends warn only when title, fields, entries, and mappings agree", async () => {
  const colors = ["#663399", "#005D5D"];
  const panel = () => legendPanel(colors);
  const lint = async (next: ReturnType<typeof panel>) =>
    ruleIds(
      await lintRenderedSpec(
        {
          $schema: "https://vega.github.io/schema/vega-lite/v6.json",
          hconcat: [panel(), next],
          resolve: { scale: { color: "independent" } },
        },
        "vega-lite",
        "chart.json",
        {},
      ),
    );

  expect(await lint(panel())).toEqual([repeatedLegend]);
  expect(await lint(legendPanel([...colors].reverse()))).not.toContain(repeatedLegend);
  const distinct = panel();
  distinct.encoding.color.title = "Group";
  expect(await lint(distinct)).not.toContain(repeatedLegend);
  const differentEntries = panel();
  differentEntries.data.values[1] = { series: "Third method", score: 2 };
  expect(await lint(differentEntries)).not.toContain(repeatedLegend);

  const differentField = panel();
  differentField.encoding.color.field = "reference";
  const referenceValues = differentField.data.values.map((row) => ({
    ...row,
    reference: row.series,
  }));
  differentField.data.values = referenceValues;
  expect(await lint(differentField)).not.toContain(repeatedLegend);
});

function legendPanel(range: string[]) {
  return {
    width: 190,
    height: 200,
    data: {
      values: [
        { series: "First method", score: 1 },
        { series: "Second method", score: 2 },
      ],
    },
    mark: "point",
    encoding: {
      x: { field: "score", type: "quantitative" },
      color: {
        field: "series",
        type: "nominal",
        title: "Method",
        scale: { range },
        legend: { orient: "bottom", columns: 1 },
      },
    },
  };
}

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

test("SVG text measurement uses the viewBox and ignores empty or hidden labels", () => {
  const svg = `<svg width="240" height="180" viewBox="0 0 120 90">
    <text font-size="2px" opacity="0">hidden</text>
    <g opacity="0"><text font-size="3px">hidden in group</text></g>
    <defs><clipPath id="clip"><rect width="120" height="90"/></clipPath></defs>
    <text font-size="4px"> </text>
    <text font-size="14px">Title</text>
    <text font-size="10px"><tspan>Tick</tspan></text>
  </svg>`;
  expect(measureSvgText(svg, 25.4)).toEqual({ text: "Tick", pt: 6 });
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
    [["--rendered", "--layout"], "--layout requires --width-mm or --placement"],
    [["--placement", "paper-single"], "require --rendered"],
    [["--rendered", "--placement", "unknown"], 'Unknown placement profile "unknown"'],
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

test("placement presets drive the rendered font-size check and allow explicit overrides", async () => {
  const { path } = await gallery("multipanel-paper-figure");
  const lint = async (...args: string[]) => {
    let output = "";
    const program = new Command();
    registerLintCommand(program, (value) => {
      output += value;
    });
    await program.parseAsync(
      ["lint", path, "--rendered", "--theme", themeName, "--json", ...args],
      { from: "user" },
    );
    return JSON.parse(output).issues.find(
      (issue: { ruleId: string }) => issue.ruleId === smallText,
    );
  };
  expect((await lint("--placement", "paper-single"))?.message).toContain(
    "at 85 mm; minimum is 8 pt",
  );
  expect(await lint("--placement", "paper-double")).toBeUndefined();
  expect(
    (await lint("--placement", "paper-double", "--width-mm", "95", "--min-font-pt", "10"))?.message,
  ).toContain("at 95 mm; minimum is 10 pt");
});

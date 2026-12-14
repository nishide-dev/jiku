import { randomUUID } from "node:crypto";
import { rm } from "node:fs/promises";
import { dirname, join } from "node:path";

type Job = { folder: string; output: string; args: string[] };

function infer(folder: string, output: string, data: string, args: string[]): Job {
  return { folder, output, args: ["infer", `examples/${folder}/${data}`, ...args] };
}

function template(
  folder: string,
  output: string,
  recipe: string,
  data: string,
  args: string[],
): Job {
  return { folder, output, args: ["template", recipe, `examples/${folder}/${data}`, ...args] };
}

const training = ["--chart", "line", "--x", "epoch", "--y", "f1", "--color", "model"];
const ablation = ["--chart", "bar", "--width", "420", "--height", "240"];
const matrix = ["--chart", "heatmap", "--x", "predicted", "--y", "actual"];
const heatmapSize = ["--width", "420", "--height", "240"];

const jobs: Job[] = [
  infer("training-curve", "chart.vl.json", "data.csv", [...training, "--title", "Training F1"]),
  infer("training-curve", "chart-aggregate.vl.json", "runs.csv", [
    ...training,
    "--aggregate",
    "mean",
    "--title",
    "Training F1 (mean over runs)",
  ]),
  infer("training-curve", "chart-error-band.vl.json", "data-with-error.csv", [
    ...training,
    "--error-band",
    "f1_se",
    "--title",
    "Training F1 with standard error",
  ]),
  infer("confusion-matrix", "chart.vl.json", "data.csv", [
    ...matrix,
    "--color",
    "count",
    "--title",
    "Confusion matrix",
  ]),
  infer("confusion-matrix", "chart-from-trials.vl.json", "trials.csv", [
    ...matrix,
    "--color",
    "n",
    "--aggregate",
    "sum",
    "--title",
    "Confusion matrix (from trials)",
  ]),
  infer("faceted-training", "chart.vl.json", "data.csv", [
    ...training,
    "--facet",
    "split",
    "--title",
    "F1 by split",
  ]),
  infer("boxplot", "chart.vl.json", "data.csv", [
    "--chart",
    "boxplot",
    "--x",
    "model",
    "--y",
    "f1",
    "--title",
    "F1 by model",
  ]),
  infer("boxplot", "chart-by-split.vl.json", "data-by-split.csv", [
    "--chart",
    "boxplot",
    "--x",
    "model",
    "--y",
    "f1",
    "--color",
    "split",
    "--title",
    "F1 by model and split",
  ]),
  infer("embedding-scatter", "chart.vl.json", "data.csv", [
    "--chart",
    "scatter",
    "--x",
    "x",
    "--y",
    "y",
    "--color",
    "label",
    "--title",
    "Embedding (2D)",
    "--width",
    "360",
    "--height",
    "360",
  ]),
  infer("ablation-bar", "chart.vl.json", "data.csv", [
    ...ablation,
    "--x",
    "component",
    "--y",
    "score",
    "--color",
    "method",
    "--title",
    "Ablation study",
  ]),
  infer("ablation-bar", "chart-grouped.vl.json", "grouped.csv", [
    ...ablation,
    "--x",
    "dataset",
    "--y",
    "score",
    "--color",
    "method",
    "--title",
    "Accuracy by dataset",
  ]),
  infer("benchmark-heatmap", "chart.vl.json", "data.csv", [
    "--chart",
    "heatmap",
    "--x",
    "task",
    "--y",
    "model",
    "--color",
    "score",
    "--title",
    "Benchmark results",
    ...heatmapSize,
  ]),
  infer("run-distribution", "chart-boxplot.vl.json", "data.csv", [
    "--chart",
    "boxplot",
    "--x",
    "method",
    "--y",
    "score",
    "--title",
    "Score distribution over seeds",
  ]),
  template("benchmark-heatmap", "chart-template.vl.json", "benchmark-heatmap", "data.csv", [
    "--x",
    "task",
    "--y",
    "model",
    "--score",
    "score",
    "--label",
    "score",
    "--highlight-best",
    "--title",
    "Benchmark results",
    "--width",
    "420",
  ]),
  template("scaling-law", "chart.vl.json", "scaling-law", "data.csv", [
    "--x",
    "flops",
    "--y",
    "loss",
    "--color",
    "family",
    "--x-scale",
    "log",
    "--fit",
    "regression",
    "--title",
    "Scaling behavior",
  ]),
  template("calibration-curve", "chart.vl.json", "calibration-curve", "data.csv", [
    "--confidence",
    "confidence",
    "--accuracy",
    "accuracy",
    "--count",
    "count",
    "--ece",
    "0.041",
    "--title",
    "Reliability diagram",
  ]),
  template("run-distribution", "chart-violin.vl.json", "violin", "runs.csv", [
    "--x",
    "method",
    "--y",
    "score",
    "--title",
    "Score distribution over seeds",
  ]),
  template("run-distribution", "chart-ecdf.vl.json", "ecdf", "runs.csv", [
    "--x",
    "score",
    "--color",
    "method",
    "--title",
    "Score ECDF by method",
  ]),
  {
    folder: "multipanel-paper-figure",
    output: "chart-composed.vl.json",
    args: [
      "template",
      "multipanel",
      "--panel",
      "examples/training-curve/chart.vl.json:a:Training",
      "--panel",
      "examples/ablation-bar/chart.vl.json:b:Ablation",
      "--layout",
      "hconcat",
    ],
  },
];

const args = process.argv.slice(2);
const check = args.includes("--check");
const folders = args.filter((arg) => arg !== "--check");
for (const folder of folders) {
  if (!jobs.some((job) => job.folder === folder))
    throw new Error(`Unknown reference example: ${folder}`);
}

const selected = jobs.filter((job) => folders.length === 0 || folders.includes(job.folder));
const stale: string[] = [];
for (const { folder, output, args: command } of selected) {
  const target = join("examples", folder, output);
  // Generate beside the target so data URLs are the same in either mode.
  const generated = check
    ? join(dirname(target), `.jiku-reference-${randomUUID()}.vl.json`)
    : target;
  try {
    const proc = Bun.spawn(
      ["bun", "run", "packages/cli/src/index.ts", ...command, "--spec-out", generated],
      {
        stdout: check ? "ignore" : "inherit",
        stderr: "inherit",
      },
    );
    if ((await proc.exited) !== 0) throw new Error(`Could not generate ${target}`);
    if (check) {
      const existing = Bun.file(target);
      if (
        !(await existing.exists()) ||
        (await existing.text()) !== (await Bun.file(generated).text())
      ) {
        stale.push(target);
      }
    }
  } finally {
    if (check) await rm(generated, { force: true });
  }
}

if (stale.length) {
  for (const target of stale) console.error(`Stale reference: ${target}`);
  console.error("Regenerate with bun run examples:regenerate.");
  process.exitCode = 1;
} else if (check) {
  console.log(`Verified ${selected.length} generated reference specs.`);
}

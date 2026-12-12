import type { Command } from "commander";
import { JikuError } from "../core/errors";
import { isFigureFile } from "../core/figure-input";
import { formatTable, toPrettyJson } from "../core/format";
import {
  type LintDomain,
  type LintRequest,
  type LintResult,
  lintSpec,
  parseLintDomain,
} from "../core/lint";
import { getLintProfile } from "../core/lint-profiles";
import { getPlacementProfile } from "../core/placement-profiles";
import type { PlacedLayout } from "../core/svg-layout";

type LintOptions = {
  json?: boolean;
  profile?: string;
  strict?: boolean;
  domain?: string;
  rendered?: boolean;
  theme?: string;
  placement?: string;
  widthMm?: string;
  minFontPt?: string;
  layout?: boolean;
};

type WriteOutput = (value: string) => void;
type RunLint = (
  inputPath: string,
  profileName: string | undefined,
  domain: LintDomain | undefined,
  rendered?: LintRequest["rendered"],
) => Promise<LintResult>;
type SetExitCode = (exitCode: 0 | 1) => void;

export function registerLintCommand(
  program: Command,
  writeOutput: WriteOutput = (value) => {
    process.stdout.write(value);
  },
  runLint: RunLint = (inputPath, profileName, domain, rendered) =>
    lintSpec({ inputPath, profileName, domain, rendered }),
  setExitCode: SetExitCode = (exitCode) => {
    process.exitCode = exitCode;
  },
): void {
  program
    .command("lint")
    .argument("<spec>", "Jiku figure YAML, Vega JSON, or Vega-Lite JSON input path")
    .description("Check a Vega or Vega-Lite spec for paper figure issues")
    .option("--json", "print JSON")
    .option("--profile <name>", "lint profile: paper, web, acl, or print")
    .option("--domain <name>", "lint domain: ml (adds ML paper figure rules)")
    .option("--rendered", "also measure the rendered figure")
    .option("--layout", "report plot and legend dimensions at the placed width")
    .option("--theme <nameOrPath>", "apply the render theme before measuring")
    .option("--placement <name>", "publication placement: paper-single or paper-double")
    .option("--width-mm <mm>", "final placed width for checking print text size")
    .option("--min-font-pt <pt>", "minimum print font size (default: 8 pt with a placement width)")
    .option("--strict", "exit with code 1 when warnings are present")
    .action(async (inputPath: string, options: LintOptions) => {
      if (options.profile !== undefined) {
        getLintProfile(options.profile);
      }

      const domain = options.domain === undefined ? undefined : parseLintDomain(options.domain);
      const rendered = parseRenderedOptions(options, isFigureFile(inputPath));
      const result = await runLint(inputPath, options.profile, domain, rendered);
      const exitCode = getLintExitCode(result, Boolean(options.strict));

      if (options.json) {
        writeOutput(toPrettyJson(result));
      } else if (result.issues.length === 0) {
        writeOutput("No lint issues found.\n");
      } else {
        writeOutput(formatHumanLintResult(result));
      }
      if (!options.json && result.layout) writeOutput(formatLayout(result.layout));

      if (exitCode !== 0) {
        setExitCode(exitCode);
      }
    });
}

function parseRenderedOptions(options: LintOptions, figureFile: boolean): LintRequest["rendered"] {
  if (!options.rendered && !figureFile) {
    if (
      options.theme !== undefined ||
      options.placement !== undefined ||
      options.widthMm !== undefined ||
      options.minFontPt !== undefined ||
      options.layout
    ) {
      throw new JikuError(
        "--theme, --placement, --width-mm, --min-font-pt, and --layout require --rendered.",
      );
    }
    return undefined;
  }
  const placement =
    options.placement === undefined ? undefined : getPlacementProfile(options.placement);
  const widthMm = parsePositiveNumber(options.widthMm, "--width-mm") ?? placement?.widthMm;
  if (options.minFontPt !== undefined && widthMm === undefined && !figureFile) {
    throw new JikuError("--min-font-pt requires --width-mm or --placement.");
  }
  if (options.layout && widthMm === undefined && !figureFile) {
    throw new JikuError("--layout requires --width-mm or --placement.");
  }

  return {
    themeName: options.theme,
    widthMm,
    minFontPt: parsePositiveNumber(options.minFontPt, "--min-font-pt") ?? placement?.minFontPt,
    ...(options.layout ? { layout: true } : {}),
  };
}

function formatLayout(layout: PlacedLayout): string {
  const { canvasMm, plotsMm, legendsMm, plotGaps, plotInsetsMm } = layout;
  const lines = [`\nPlaced layout: ${canvasMm.width} × ${canvasMm.height} mm`];
  for (const [index, plot] of plotsMm.entries()) {
    lines.push(`  Plot ${index + 1}: ${plot.width} × ${plot.height} mm at (${plot.x}, ${plot.y})`);
  }
  for (const [index, legend] of legendsMm.entries()) {
    const gap = legend.nearestPlot;
    lines.push(
      `  Legend ${index + 1}: ${legend.width} × ${legend.height} mm at (${legend.x}, ${legend.y})${gap ? `; ${gap.gapMm} mm from plot ${gap.plot}` : ""}`,
    );
  }
  for (const gap of plotGaps) {
    lines.push(`  Plots ${gap.from} → ${gap.to}: ${gap.gapMm} mm ${gap.axis} gap`);
  }
  if (plotInsetsMm) {
    const { top, right, bottom, left } = plotInsetsMm;
    lines.push(
      `  Plot insets (including axes and guides): top ${top}, right ${right}, bottom ${bottom}, left ${left} mm`,
    );
  }
  return `${lines.join("\n")}\n`;
}

function parsePositiveNumber(value: string | undefined, flag: string): number | undefined {
  if (value === undefined) return undefined;
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) {
    throw new JikuError(`${flag} must be a positive number.`);
  }
  return number;
}

export function getLintExitCode(result: LintResult, strict: boolean): 0 | 1 {
  if (result.errorCount > 0) {
    return 1;
  }

  if (strict && result.warningCount > 0) {
    return 1;
  }

  return 0;
}

export function formatHumanLintResult(result: LintResult): string {
  const summary = `${formatCount(result.warningCount, "warning")}, ${formatCount(
    result.errorCount,
    "error",
  )}`;
  const table = formatTable({
    headers: ["severity", "rule", "path", "message"],
    rows: result.issues.map((issue) => [issue.severity, issue.ruleId, issue.path, issue.message]),
  });

  const hints = result.issues.flatMap((issue) =>
    issue.ruleId.startsWith("rendered-") && issue.suggestion
      ? [`Hint (${issue.ruleId}, ${issue.path}): ${issue.suggestion}\n`]
      : [],
  );
  return `${summary}\n${table}\n${hints.join("")}`;
}

function formatCount(count: number, singular: string): string {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}

import type { Command } from "commander";
import { JikuError } from "../core/errors";
import { formatTable, toPrettyJson } from "../core/format";
import {
  type LintDomain,
  type LintRequest,
  type LintResult,
  lintSpec,
  parseLintDomain,
} from "../core/lint";
import { getLintProfile } from "../core/lint-profiles";

type LintOptions = {
  json?: boolean;
  profile?: string;
  strict?: boolean;
  domain?: string;
  rendered?: boolean;
  theme?: string;
  widthMm?: string;
  minFontPt?: string;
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
    .argument("<spec>", "Vega or Vega-Lite JSON input path")
    .description("Check a Vega or Vega-Lite spec for paper figure issues")
    .option("--json", "print JSON")
    .option("--profile <name>", "lint profile: paper, web, acl, or print")
    .option("--domain <name>", "lint domain: ml (adds ML paper figure rules)")
    .option("--rendered", "also measure the rendered figure")
    .option("--theme <nameOrPath>", "apply the render theme before measuring")
    .option("--width-mm <mm>", "final placed width for checking print text size")
    .option("--min-font-pt <pt>", "minimum print font size (default: 8 pt with --width-mm)")
    .option("--strict", "exit with code 1 when warnings are present")
    .action(async (inputPath: string, options: LintOptions) => {
      if (options.profile !== undefined) {
        getLintProfile(options.profile);
      }

      const domain = options.domain === undefined ? undefined : parseLintDomain(options.domain);
      const rendered = parseRenderedOptions(options);
      const result = await runLint(inputPath, options.profile, domain, rendered);
      const exitCode = getLintExitCode(result, Boolean(options.strict));

      if (options.json) {
        writeOutput(toPrettyJson(result));
      } else if (result.issues.length === 0) {
        writeOutput("No lint issues found.\n");
      } else {
        writeOutput(formatHumanLintResult(result));
      }

      if (exitCode !== 0) {
        setExitCode(exitCode);
      }
    });
}

function parseRenderedOptions(options: LintOptions): LintRequest["rendered"] {
  if (!options.rendered) {
    if (
      options.theme !== undefined ||
      options.widthMm !== undefined ||
      options.minFontPt !== undefined
    ) {
      throw new JikuError("--theme, --width-mm, and --min-font-pt require --rendered.");
    }
    return undefined;
  }
  if (options.minFontPt !== undefined && options.widthMm === undefined) {
    throw new JikuError("--min-font-pt requires --width-mm.");
  }

  return {
    themeName: options.theme,
    widthMm: parsePositiveNumber(options.widthMm, "--width-mm"),
    minFontPt: parsePositiveNumber(options.minFontPt, "--min-font-pt"),
  };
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

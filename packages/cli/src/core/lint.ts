import { JikuError } from "./errors";
import { isFigureFile, loadFigureInput } from "./figure-input";
import { loadLintDataRows } from "./lint-data";
import { getLintProfile } from "./lint-profiles";
import { runLintRules } from "./lint-rules";
import type { RenderedLintOptions } from "./rendered-lint";
import { detectSpecType } from "./spec";
import type { PlacedLayout } from "./svg-layout";

export type LintSeverity = "error" | "warning";

export type LintIssue = {
  severity: LintSeverity;
  ruleId: string;
  path: string;
  message: string;
  suggestion?: string;
};

export type LintResult = {
  ok: boolean;
  errorCount: number;
  warningCount: number;
  issues: LintIssue[];
  layout?: PlacedLayout;
};

export type LintDomain = "ml";

const LINT_DOMAINS: LintDomain[] = ["ml"];

export function parseLintDomain(value: string): LintDomain {
  if ((LINT_DOMAINS as string[]).includes(value)) {
    return value as LintDomain;
  }

  throw new JikuError(
    `Unknown lint domain "${value}". Expected one of: ${LINT_DOMAINS.join(", ")}.`,
  );
}

export type LintRequest = {
  inputPath: string;
  profileName?: string | undefined;
  domain?: LintDomain | undefined;
  rendered?: RenderedLintOptions | undefined;
};

export async function lintSpec(request: LintRequest): Promise<LintResult> {
  const profile = getLintProfile(request.profileName);
  let figure: Awaited<ReturnType<typeof loadFigureInput>>;

  try {
    figure = await loadFigureInput(request.inputPath);
  } catch (error) {
    if (error instanceof JikuError) {
      return createLintResult([
        {
          severity: "error",
          ruleId: isFigureFile(request.inputPath) ? "figure-invalid" : "spec-unreadable",
          path: "$",
          message: `Could not read ${request.inputPath}: ${error.message}`,
          suggestion: isFigureFile(request.inputPath)
            ? "Check the YAML figure fields and its data path."
            : "Provide a readable JSON object file.",
        },
      ]);
    }

    throw error;
  }

  const { spec, placement, themeName } = figure;

  let specType: ReturnType<typeof detectSpecType>;

  try {
    specType = detectSpecType(spec);
  } catch (error) {
    if (error instanceof JikuError) {
      return createLintResult([
        {
          severity: "error",
          ruleId: "spec-unknown-type",
          path: "$",
          message: "Could not determine whether the input is Vega-Lite or Vega.",
          suggestion:
            "Add a Vega/Vega-Lite $schema or recognizable mark/encoding or marks/scales fields.",
        },
      ]);
    }

    throw error;
  }

  const externalDataRows =
    request.domain === "ml" ? await loadLintDataRows(spec, request.inputPath) : undefined;

  const issues = runLintRules({
    inputPath: request.inputPath,
    spec,
    specType,
    profile,
    domain: request.domain,
    externalDataRows,
  });
  if (request.rendered !== undefined || placement !== undefined) {
    const { inspectRenderedSpec } = await import("./rendered-lint");
    const result = await inspectRenderedSpec(spec, specType, request.inputPath, {
      widthMm: request.rendered?.widthMm ?? placement?.widthMm,
      minFontPt: request.rendered?.minFontPt ?? placement?.minFontPt,
      themeName: request.rendered?.themeName ?? themeName,
      layout: request.rendered?.layout,
    });
    issues.push(...result.issues);
    if (result.layout) return { ...createLintResult(issues), layout: result.layout };
  }
  return createLintResult(issues);
}

export function createLintResult(issues: LintIssue[]): LintResult {
  const errorCount = issues.filter((issue) => issue.severity === "error").length;
  const warningCount = issues.filter((issue) => issue.severity === "warning").length;

  return {
    ok: errorCount === 0,
    errorCount,
    warningCount,
    issues,
  };
}

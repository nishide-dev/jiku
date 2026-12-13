"""Compare spacing presets on the exact same specs at the same placed widths."""

import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from run import ROOT, REPO, bounds, jiku


def measure(spec, width, theme, output):
    jiku("render", spec, "--theme", theme, "--out", str(output))
    result = json.loads(jiku(
        "lint", spec, "--rendered", "--layout", "--theme", theme,
        "--width-mm", str(width), "--json",
    ))
    layout = result["layout"]
    return {
        "heightMm": layout["canvasMm"]["height"],
        "largestPlotWidthMm": max((box["width"] for box in layout["plotsMm"]), default=None),
        "minTextPt": bounds(output, width)["minTextPt"],
        "renderedWarnings": [issue["ruleId"] for issue in result["issues"] if issue["ruleId"].startswith("rendered-")],
    }


def main():
    cases = {
        "gallery-pareto": ("examples/pareto-frontier/chart.vl.json", 85),
        "gallery-multipanel": ("examples/multipanel-paper-figure/chart.vl.json", 180),
    }
    for meta_path in sorted((ROOT / "cases").glob("*/case.json")):
        width = json.loads(meta_path.read_text())["widthMm"]
        spec = (meta_path.parent / "revised.vl.json").relative_to(REPO).as_posix()
        cases[meta_path.parent.name] = (spec, width)

    results = {}
    with TemporaryDirectory(prefix="jiku-compact-study-") as workspace:
        for name, (spec, width) in cases.items():
            results[name] = {
                "spec": spec,
                "widthMm": width,
                **{theme: measure(spec, width, theme, Path(workspace) / f"{name}-{theme}.svg")
                   for theme in ("paper-clean", "paper-compact")},
            }
            print(name, *(results[name][theme] for theme in ("paper-clean", "paper-compact")), flush=True)
    output = ROOT / "compact-measurements.json"
    formatted = subprocess.run(
        ["node_modules/.bin/biome", "format", "--stdin-file-path", output.relative_to(REPO).as_posix()],
        cwd=REPO, input=json.dumps(results), text=True, capture_output=True, check=True,
    ).stdout
    output.write_text(formatted)


if __name__ == "__main__":
    main()

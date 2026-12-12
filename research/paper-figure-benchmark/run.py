"""Render and measure the study's fixed before/after pairs with Jiku on PATH."""

import argparse
import json
from pathlib import Path
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[1]
NUMBER = r"-?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?"
RECT = re.compile(rf"M0,0h({NUMBER})v({NUMBER})h-{NUMBER}Z")


def jiku(*args):
    result = subprocess.run(["jiku", *args], cwd=REPO, text=True, capture_output=True)
    if result.returncode:
        raise SystemExit(f"jiku {' '.join(args)} failed\n{result.stdout}{result.stderr}")
    return result.stdout


def bounds(svg, width_mm):
    root = ET.parse(svg).getroot()
    _, _, width, height = map(float, root.attrib["viewBox"].split())
    mm = width_mm / width
    fonts = []
    legends = 0
    plots = []
    for node in root.iter():
        if node.tag.endswith("}text") and "font-size" in node.attrib and "".join(node.itertext()).strip():
            fonts.append(float(node.attrib["font-size"].removesuffix("px")))
        if node.get("aria-roledescription") == "legend":
            legends += 1
        children = list(node)
        # A Vega plot group owns its background and its axes. Ignore the
        # backgrounds of decorative groups and scopes containing other plots.
        if not any(
            "role-axis" in grandchild.get("class", "").split()
            for child in children
            for grandchild in child
        ):
            continue
        for child in children:
            if child.get("class") != "background":
                continue
            match = RECT.fullmatch(child.get("d", ""))
            if match:
                w, h = map(float, match.groups())
                if w > 0 and h > 0:
                    plots.append((w, h))
    return {
        "heightMm": round(height * mm, 2),
        "minTextPt": round(min(fonts) * mm * 72 / 25.4, 2) if fonts else None,
        "legendCount": legends,
        "largestPlotWidthMm": round(max(w for w, _ in plots) * mm, 2) if plots else None,
        "plotAreaSharePct": round(sum(w * h for w, h in plots) * 100 / (width * height), 1) if plots else None,
    }


def one_variant(case, variant, width_mm, measure_only):
    relative = (case / f"{variant}.vl.json").relative_to(REPO).as_posix()
    svg = case / f"{variant}.svg"
    if not measure_only:
        jiku("render", relative, "--theme", "paper-clean", "--out", svg.relative_to(REPO).as_posix())
    lint = json.loads(jiku("lint", relative, "--rendered", "--theme", "paper-clean", "--width-mm", str(width_mm), "--json"))
    return {**bounds(svg, width_mm), "diagnostics": lint["issues"]}


def inline_observations(node):
    """Compare observations independently of how layers share a data block."""
    if isinstance(node, dict):
        data = node.get("data")
        if isinstance(data, dict):
            if "url" in data:
                raise ValueError("Benchmark specs must be self-contained")
            yield from (json.dumps(row, sort_keys=True) for row in data.get("values", []))
        for key, child in node.items():
            if key != "data":
                yield from inline_observations(child)
    elif isinstance(node, list):
        for child in node:
            yield from inline_observations(child)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--measure-only", action="store_true", help="reuse saved SVGs; run lint again")
    args = parser.parse_args()
    results = {"theme": "paper-clean", "cases": {}}
    for case in sorted((ROOT / "cases").iterdir()):
        if not case.is_dir():
            continue
        meta = json.loads((case / "case.json").read_text())
        specs = [json.loads((case / f"{variant}.vl.json").read_text()) for variant in ("baseline", "revised")]
        before, after = [set(inline_observations(spec)) for spec in specs]
        if not before or before != after:
            raise SystemExit(f"{case.name}: before/after inline observations do not match")
        pair = {variant: one_variant(case, variant, meta["widthMm"], args.measure_only) for variant in ("baseline", "revised")}
        results["cases"][case.name] = {**meta, **pair}
        print(case.name, *(
            f"{variant}: {values['heightMm']} mm, text {values['minTextPt']} pt"
            for variant, values in pair.items()
        ), sep=" | ", flush=True)
    (ROOT / "measurements.json").write_text(json.dumps(results, indent=2, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    main()

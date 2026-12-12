"""Build deterministic dogfood fixtures; all observations and method names are invented."""

import copy
import csv
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[1]
METHODS = [f"Method {letter}" for letter in "ABCDE"]
COLORS = ["#6929C4", "#0072B2", "#005D5D", "#9F1853", "#9F580A"]


def run(*args):
    argv = [str(arg.relative_to(REPO) if isinstance(arg, Path) else arg) for arg in args]
    return subprocess.run(["jiku", *argv], cwd=REPO, check=True, text=True, capture_output=True).stdout


def dataset(directory, fields, rows):
    directory.mkdir(exist_ok=True)
    path = directory / "synthetic.csv"
    with path.open("w", newline="") as output:
        writer = csv.writer(output, lineterminator="\n")
        writer.writerow(fields)
        writer.writerows(rows)
    return path


def save(directory, name, spec):
    path = directory / f"{name}.vl.json"
    formatted = subprocess.run(
        ["node_modules/.bin/biome", "format", "--stdin-file-path", str(path.relative_to(REPO))],
        cwd=REPO, input=json.dumps(spec), check=True, text=True, capture_output=True,
    ).stdout
    path.write_text(formatted)


def render(directory, name):
    spec = directory / f"{name}.vl.json"
    print(name, run("lint", spec, "--theme", "paper-clean", "--placement", "paper-double", "--rendered", "--json").strip())
    print(run("render", spec, "--theme", "paper-clean", "--out", directory / f"{name}.svg").strip())


def color():
    return {
        "field": "method", "type": "nominal", "title": "Method",
        "scale": {"domain": METHODS, "range": COLORS},
        "legend": {"orient": "bottom", "columns": 5, "symbolOpacity": 1},
    }


def style(title, subtitle):
    return {
        "title": {"text": title, "subtitle": subtitle, "anchor": "start"},
        "config": {
            "axis": {"titleFontSize": 13, "labelFontSize": 13},
            "header": {"labelFontSize": 15, "title": None},
            "legend": {"labelFontSize": 13, "titleFontSize": 13},
            "title": {"fontSize": 17, "subtitleFontSize": 13},
        },
    }


def micheli():
    directory = ROOT / "micheli-fig2"
    rows = []
    for i, scale in enumerate((400, 120, 850, 6, 15, 450, 320), 1):
        for j, method in enumerate(METHODS):
            for step in range(0, 101, 10):
                t = step / 100
                estimate = scale * (0.03 + (0.78 + 0.045 * j) * (0.7 * t**0.65 + 0.3 * t))
                se = scale * (0.009 + t * (0.035 + 0.002 * j))
                rows.append((f"Scenario {i}", method, step, *(round(v, 6) for v in (estimate, se, estimate-se, estimate+se))))
    data = dataset(directory, ("panel", "method", "iteration", "estimate", "se", "low", "high"), rows)
    baseline = directory / "baseline.vl.json"
    run("infer", data, "--chart", "line", "--x", "iteration", "--y", "estimate", "--color", "method", "--facet", "panel", "--error-band", "se", "--title", "Synthetic regret curves", "--width", 120, "--height", 95, "--spec-out", baseline)
    base = json.loads(baseline.read_text())
    revised = {
        "$schema": base["$schema"], "data": base["data"],
        "facet": {"field": "panel", "type": "nominal", "title": None}, "columns": 4,
        "resolve": {"scale": {"x": "independent", "y": "independent"}},
        **style("Synthetic regret curves", "Shading: synthetic ±1 standard error"),
        "spec": {"width": 120, "height": 100, "encoding": {
            "x": {"field": "iteration", "type": "quantitative", "title": "Iteration", "scale": {"domain": [0, 100]}, "axis": {"values": [0, 50, 100]}},
        }, "layer": [
            {"mark": {"type": "area", "opacity": 0.14}, "encoding": {
                "color": color(),
                "y": {"field": "low", "type": "quantitative", "title": "Regret", "axis": {"tickCount": 3}},
                "y2": {"field": "high"},
            }},
            {"mark": {"type": "line", "strokeWidth": 1.7}, "encoding": {
                "color": color(),
                "y": {"field": "estimate", "type": "quantitative", "title": "Regret", "axis": {"tickCount": 3}},
            }},
        ]},
    }
    save(directory, "shared", revised)
    for name in ("baseline", "shared"):
        render(directory, name)


def bisht():
    directory = ROOT / "bisht-fig2"
    rows = [(f"Setting {i+1}", method, (10 + 5*k) / 100, round(36 + j*1.8 + i - k*(2 + j*.18) + ((j+k+i)%3)*.6, 2))
            for i in range(3) for j, method in enumerate(METHODS) for k in range(9)]
    data = dataset(directory, ("panel", "method", "alpha", "set_size"), rows)
    run("infer", data, "--chart", "line", "--x", "alpha", "--y", "set_size", "--color", "method", "--facet", "panel", "--title", "Synthetic set-size sweeps", "--width", 145, "--height", 145, "--spec-out", directory / "baseline.vl.json")
    base = json.loads((directory / "baseline.vl.json").read_text())
    base.update(style("Synthetic set-size sweeps", "Illustrative data"))
    base.update({"facet": {"field": "panel", "type": "nominal", "title": None}, "columns": 3})
    base["spec"]["mark"] = {"type": "line", "point": {"filled": True, "size": 18}}
    base["spec"]["encoding"].update({
        "x": {"field": "alpha", "type": "quantitative", "title": "Alpha", "scale": {"zero": False}, "axis": {"values": [.1, .3, .5]}},
        "y": {"field": "set_size", "type": "quantitative", "title": "Average set size", "axis": {"tickCount": 4}},
        "color": color(),
    })
    base["resolve"] = {"scale": {"color": "shared"}}
    save(directory, "shared", base)
    repeated = copy.deepcopy(base)
    repeated["resolve"]["scale"]["color"] = "independent"
    repeated["spec"]["encoding"]["color"]["legend"]["columns"] = 2
    save(directory, "repeated", repeated)
    for name in ("repeated", "shared"):
        render(directory, name)


if __name__ == "__main__":
    micheli()
    bisht()

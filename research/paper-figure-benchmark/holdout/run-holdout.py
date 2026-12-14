"""Reproduce the three held-out designs with the public Jiku CLI."""

import json
import math
from pathlib import Path
import random
import subprocess
import xml.etree.ElementTree as ET

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
SCHEMA = "https://vega.github.io/schema/vega-lite/v6.json"
COLORS = ["#6929C4", "#0072B2", "#005D5D", "#9F1853", "#9F580A", "#D22630", "#006B2D", "#6E4C1E", "#374151", "#9A3E9B"]


def mae():
    ratios = [10, 20, 30, 40, 50, 60, 70, 75, 80, 90]
    panels = [
        ("(a) Fine-tuning", [83.2, 83.4, 83.4, 84.7, 84.9, 85.0, 84.9, 84.9, 84.5, 83.0], [82.8, 85.2], [83, 84, 85]),
        ("(b) Linear probing", [54.6, 58.9, 61.7, 67.0, 69.9, 71.8, 73.2, 73.5, 71.8, 66.1], [50, 75], [50, 60, 70]),
    ]
    return {
        "$schema": SCHEMA,
        "title": {"text": "MAE masking sweep", "anchor": "start"},
        "resolve": {"scale": {"y": "independent"}},
        "vconcat": [
            {
                "title": {"text": name, "anchor": "start"}, "width": 210, "height": 65,
                "data": {"values": [{"ratio": r, "accuracy": a} for r, a in zip(ratios, accuracies)]},
                "mark": {"type": "line", "point": {"filled": True, "size": 30}, "color": "#005D5D"},
                "encoding": {
                    "x": {"field": "ratio", "type": "quantitative", "title": "Masking ratio (%)",
                          "scale": {"domain": [8, 92], "nice": False}, "axis": {"values": [10, 30, 50, 70, 90]}},
                    "y": {"field": "accuracy", "type": "quantitative", "title": "Top-1 (%)",
                          "scale": {"domain": domain, "nice": False}, "axis": {"values": ticks}},
                },
            }
            for name, accuracies, domain, ticks in panels
        ],
    }


def flash_attention():
    lengths = ["512", "1k", "2k", "4k", "8k", "16k"]
    values = {
        "PyTorch": [10, 10, 10, 10, 10, None],
        "FlashAttention": [56, 70, 81, 89, 91, 94],
        "xFormers": [71, 82, 89, 92, 94, 95],
        "FA Triton": [78, 99, 112, 131, 137, 143],
        "FlashAttention-2": [115, 146, 167, 177, 181, 183],
    }
    methods = list(values)
    return {
        "$schema": SCHEMA, "width": 275, "height": 136,
        "title": {"text": "Causal attention on A100", "subtitle": "Forward pass, head dimension 64", "anchor": "start"},
        "data": {"values": [
            {"length": length, "method": method, "speed": speed}
            for method, series in values.items() for length, speed in zip(lengths, series)
        ]},
        "encoding": {
            "x": {"field": "length", "type": "ordinal", "sort": lengths, "title": "Sequence length", "axis": {"labelAngle": 0}},
            "xOffset": {"field": "method", "type": "nominal", "sort": methods},
        },
        "layer": [
            {"mark": "bar", "encoding": {
                "y": {"field": "speed", "type": "quantitative", "title": "Speed (TFLOP/s)", "stack": None,
                      "scale": {"domain": [0, 200], "zero": True}, "axis": {"values": [0, 50, 100, 150, 200]}},
                "color": {"field": "method", "type": "nominal", "title": "Implementation",
                          "scale": {"domain": methods, "range": COLORS[:5]}, "legend": {"orient": "bottom", "columns": 2}},
            }},
            {"transform": [{"filter": "datum.speed == null"}],
             "mark": {"type": "text", "angle": 270, "align": "left", "dx": 3, "fontSize": 12},
             "encoding": {"y": {"datum": 0}, "text": {"value": "OOM"}}},
        ],
    }


def embeddings():
    rng = random.Random(75)
    rows = []
    labels = [str(i) for i in range(10)]
    for digit, label in enumerate(labels):
        angle = digit * math.tau / 10
        cx, cy = math.cos(angle), math.sin(angle)
        for i in range(40):
            u, v = rng.gauss(0, 1), rng.gauss(0, 1)
            point_id = 40 * digit + i
            for panel, radius, spread in [("(a) Clustered", 2, .13), ("(b) Overlapping", .7, .46)]:
                x = radius * cx + spread * u
                y = radius * cy + spread * v
                rows.append({"id": point_id, "label": label, "panel": panel, "x": round(x, 4), "y": round(y, 4)})
    return {
        "$schema": SCHEMA, "title": {"text": "Paired embedding layouts", "subtitle": "Synthetic coordinates, 400 paired points", "anchor": "start"},
        "data": {"values": rows},
        "facet": {"field": "panel", "type": "nominal", "title": None}, "columns": 2,
        "spec": {
            "width": 175, "height": 175, "mark": {"type": "point", "filled": True, "size": 15, "opacity": .8},
            "encoding": {
                "x": {"field": "x", "type": "quantitative", "scale": {"domain": [-2.6, 2.6]}, "axis": None},
                "y": {"field": "y", "type": "quantitative", "scale": {"domain": [-2.6, 2.6]}, "axis": None},
                "color": {"field": "label", "type": "nominal", "title": "Class",
                          "scale": {"domain": labels, "range": COLORS}, "legend": {"orient": "bottom", "columns": 10}},
            },
        },
    }


def run(*args, source=None):
    return subprocess.run(args, cwd=REPO, input=source, text=True, check=True, capture_output=True).stdout


def jiku(*args):
    return run("jiku", *args)


def save_json(path, contents):
    text = run("node_modules/.bin/biome", "format", "--stdin-file-path", str(path.relative_to(REPO)), source=json.dumps(contents))
    path.write_text(text)


def main():
    results = {}
    for name, spec, width in [("mae", mae(), 85), ("flashattention2", flash_attention(), 85), ("tsne-layout", embeddings(), 180)]:
        input_path = HERE / f"{name}.vl.json"
        save_json(input_path, spec)
        results[name] = {"widthMm": width}
        for theme in ("paper-clean", "paper-compact"):
            svg_path = HERE / f"{name}-{theme}.svg"
            rel = input_path.relative_to(REPO).as_posix()
            jiku("render", rel, "--theme", theme, "--out", svg_path.relative_to(REPO).as_posix())
            lint = json.loads(jiku("lint", rel, "--theme", theme, "--rendered", "--layout", "--width-mm", str(width), "--json"))
            svg = ET.parse(svg_path).getroot()
            svg_width = float(svg.attrib["viewBox"].split()[2])
            font = min(float(e.attrib["font-size"].removesuffix("px")) for e in svg.iter()
                       if e.tag.endswith("}text") and "font-size" in e.attrib and "".join(e.itertext()).strip())
            results[name][theme] = {"minTextPt": round(font * width * 72 / 25.4 / svg_width, 2), **lint}
            print(name, theme, results[name][theme]["minTextPt"], lint["layout"]["canvasMm"], [i["ruleId"] for i in lint["issues"]])
    save_json(HERE / "measurements.json", results)


if __name__ == "__main__":
    main()

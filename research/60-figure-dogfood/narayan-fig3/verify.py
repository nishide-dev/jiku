"""Check both SVGs against Tables 5–6 and the revised 85 mm placement."""

import csv
import math
import re
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent
svg = ET.parse(HERE / "revised.svg").getroot()
points = {}
for mark in svg.iter():
    if mark.get("aria-roledescription") != "point":
        continue
    label = mark.attrib["aria-label"].split(";")[0]
    axis, count = label.split(": ")
    transform = re.fullmatch(r"translate\(([^,]+),([^,]+)\)", mark.attrib["transform"])
    assert transform is not None, mark.attrib["transform"]
    key = axis, int(count)
    assert key not in points, key
    points[key] = tuple(map(float, transform.groups()))

expected = (
    ("Chunks", "chunks", (-8, 136), (0.44, 0.62),
     [(1, .59375), (16, .53906), (32, .5), (64, .48438), (128, .46094)]),
    ("Subtasks", "subtasks", (0.75, 4.25), (0, 0.9),
     [(1, .70313), (2, .39844), (3, .19531), (4, .14844)]),
)
assert len(points) == 9, len(points)
baseline = ET.parse(HERE / "baseline.svg").getroot()
paths = {
    mark.attrib["aria-label"].split(":", 1)[0]: mark.attrib["d"]
    for mark in baseline.iter()
    if mark.get("aria-roledescription") == "line mark"
}
# These are the inferred axes in the published baseline, in panel-local units.
baseline_domains = {"chunks": (0, 130, .6), "subtasks": (1, 4, .8)}
assert paths.keys() == baseline_domains.keys()
for axis, field, (xmin, xmax), (ymin, ymax), table in expected:
    with (HERE / f"{field}.csv").open(newline="") as source:
        rows = [(int(row[field]), float(row["accuracy"])) for row in csv.DictReader(source)]
    assert rows == table, (field, rows)
    path = paths[field]
    assert re.fullmatch(r"M[-\d.]+,[-\d.]+(?:L[-\d.]+,[-\d.]+)*", path), field
    vertices = [tuple(map(float, pair.split(","))) for pair in re.split("[ML]", path)[1:]]
    assert len(vertices) == len(table), field
    left, right, top = baseline_domains[field]
    for (x, y), (count, accuracy) in zip(vertices, table):
        # Vega emits path coordinates rounded to three decimal places.
        assert math.isclose(x, 160 * (count - left) / (right - left), abs_tol=0.00051), (field, count, x)
        assert math.isclose(y, 135 * (top - accuracy) / top, abs_tol=0.00051), (field, count, y)
    for count, accuracy in table:
        x, y = points[axis, count]
        assert math.isclose(x, 112 * (count - xmin) / (xmax - xmin), abs_tol=1e-6)
        assert math.isclose(y, 100 * (ymax - accuracy) / (ymax - ymin), abs_tol=1e-6)

gap_ratio = (points["Chunks", 128][0] - points["Chunks", 64][0]) / (
    points["Chunks", 64][0] - points["Chunks", 32][0]
)
assert math.isclose(gap_ratio, 2, abs_tol=1e-6), gap_ratio
width = float(svg.attrib["viewBox"].split()[2])
min_font = min(float(text.attrib["font-size"].removesuffix("px")) for text in svg.iter() if text.tag.endswith("}text"))
min_pt = min_font * (85 / 25.4) * 72 / width
assert min_pt >= 8, min_pt
print(f"Both Narayan variants match all 9 coordinates; gap ratio {gap_ratio:.2f}; revised text {min_pt:.2f} pt at 85 mm")

"""Check that the rendered comparison retains its intended marks and legends."""

from collections import Counter
import csv
import math
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent


def read_svg(path):
    return ET.parse(ROOT / path).getroot()


def roles(svg):
    return Counter(node.get("aria-roledescription") for node in svg.iter())


def point_signature(svg):
    return Counter(
        (node.get("aria-label"), node.get("fill"), node.get("transform"))
        for node in svg.iter()
        if node.get("aria-roledescription") == "point"
    )


def check_micheli_bands(variant, height, y_maxima, role):
    with (ROOT / "micheli-fig2/synthetic.csv").open(newline="") as source:
        rows = list(csv.DictReader(source))
    svg = read_svg(f"micheli-fig2/{variant}.svg")
    cells = [node for node in svg.iter() if node.get("class") == "mark-group role-scope cell"]
    assert len(cells) == 1 and len(cells[0]) == 7, variant
    for index, (panel, y_max) in enumerate(zip(cells[0], y_maxima), 1):
        scenario = f"Scenario {index}"
        paths = [mark for mark in panel.iter() if mark.get("aria-roledescription") == role]
        assert len(paths) == 5, (variant, scenario)
        methods = set()
        for mark in paths:
            label = mark.attrib["aria-label"]
            method = re.search(r"\b[Mm]ethod: (Method [A-E])(?:;|$)", label).group(1)
            assert method not in methods, (variant, scenario, method)
            methods.add(method)
            series = [row for row in rows if row["panel"] == scenario and row["method"] == method]
            path = mark.attrib["d"]
            assert re.fullmatch(r"M[-\d.]+,[-\d.]+(?:L[-\d.]+,[-\d.]+)*Z", path), label
            points = [tuple(map(float, pair.split(","))) for pair in re.split("[ML]", path[:-1])[1:]]
            assert len(series) == 11 and len(points) == 22, label
            for bound, edge in (("low", points[:11]), ("high", points[11:][::-1])):
                for row, (x, y) in zip(series, edge):
                    iteration = float(row["iteration"])
                    if variant == "baseline":
                        sign = -1 if bound == "low" else 1
                        value = float(row["estimate"]) + sign * float(row["se"])
                    else:
                        value = float(row[bound])
                    context = variant, scenario, method, bound, iteration
                    assert math.isclose(x, 120 * iteration / 100, abs_tol=0.00051), context
                    assert math.isclose(y, height * (1 - value / y_max), abs_tol=0.00051), context


# The saved specimens use these Vega-Lite nice domains. Check against fixed
# scales rather than deriving a scale from the path being tested.
check_micheli_bands("baseline", 95, [900] * 7, "errorband")
check_micheli_bands("shared", 100, [450, 130, 900, 6.5, 16, 500, 350], "area mark")
micheli = roles(read_svg("micheli-fig2/shared.svg"))
assert (micheli["line mark"], micheli["area mark"], micheli["legend"]) == (35, 35, 1)

repeated = read_svg("bisht-fig2/repeated.svg")
shared = read_svg("bisht-fig2/shared.svg")
assert (roles(repeated)["legend"], roles(shared)["legend"]) == (3, 1)
before, after = point_signature(repeated), point_signature(shared)
assert sum(before.values()) == 135 and before == after

print("Micheli: 770 band vertices checked per variant. Bisht: all 135 points unchanged with one shared key.")

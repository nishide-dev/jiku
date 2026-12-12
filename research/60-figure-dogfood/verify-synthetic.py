"""Check that the rendered comparison retains its intended marks and legends."""

from collections import Counter
from pathlib import Path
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


micheli = roles(read_svg("micheli-fig2/shared.svg"))
assert (micheli["line mark"], micheli["area mark"], micheli["legend"]) == (35, 35, 1)

repeated = read_svg("bisht-fig2/repeated.svg")
shared = read_svg("bisht-fig2/shared.svg")
assert (roles(repeated)["legend"], roles(shared)["legend"]) == (3, 1)
before, after = point_signature(repeated), point_signature(shared)
assert sum(before.values()) == 135 and before == after

print("Micheli: 35 curves, 35 bands, one key. Bisht: three keys reduced to one; all 135 points unchanged.")

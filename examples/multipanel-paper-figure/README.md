# Multi-panel paper figure (hand-written spec)

A Figure-2(a)/(b)/(c)-style composite: three Vega-Lite views concatenated with
`hconcat`, each with its own small CSV and a bold, left-anchored panel label.
This is a hand-written spec — `infer` does not generate multi-panel layouts.

| Panel | Content | Data |
|-------|---------|------|
| (a) | Learning curve (line, two models) | `learning-curve.csv` |
| (b) | Ablation dot plot (variants kept in CSV order) | `ablation.csv` |
| (c) | Quality vs latency scatter (Pareto-style trade-off) | `pareto.csv` |

Panel labels are panel `title` objects:

```json
"title": { "text": "(a) Training", "anchor": "start", "fontWeight": "bold" }
```

Keep the label text short; put full experimental detail in the LaTeX caption.

## Render

The theme is applied once at render time and styles all panels uniformly
(theme config merges into the top-level `config`, which is global across
concatenated views):

```bash
jiku render examples/multipanel-paper-figure/chart.vl.json \
  --theme paper-clean \
  --format svg \
  --out examples/multipanel-paper-figure/output.svg
```

Or from the repo root: `bun run render:multipanel`.

The `Model` and `Family` legends have independent color scales and sit beneath
their respective panels. The gallery is tuned for a 180 mm double-column width:

```bash
jiku lint examples/multipanel-paper-figure/chart.vl.json --rendered --theme paper-clean --width-mm 180
jiku render examples/multipanel-paper-figure/chart.vl.json --theme paper-clean --scale 2 \
  --out docs/assets/gallery/examples/multipanel-paper-figure.png
```

The static `size-missing` warning checks top-level dimensions; in this `hconcat`
spec, width and height are set on each panel. The rendered check measures the full figure.

## Compose from existing specs with the template CLI

`chart-composed.vl.json` is generated (not hand-written) by the `multipanel`
template, which reads existing `.vl.json` files, rewrites their relative
`data.url` values, and wraps them in `hconcat`/`vconcat` with panel labels:

```bash
jiku template multipanel \
  --panel examples/training-curve/chart.vl.json:a:Training \
  --panel examples/ablation-bar/chart.vl.json:b:Ablation \
  --layout hconcat \
  --spec-out examples/multipanel-paper-figure/chart-composed.vl.json
```

Regenerate from the repo root with `bun run template:multipanel`. Add
`--theme <name> --out <path>.svg` to also render and write a `.meta.json`
sidecar. `--panel` values use `<spec-path>:<label>[:<title>]>`; the template
takes no `<data>` argument.

## Facet vs concat vs separate files

| Approach | Use when | Trade-off |
|----------|----------|-----------|
| `--facet` (`infer`) / `facet` spec | Same chart repeated over one field's values (same data, same encodings) | Shared scales and legend for free; panels cannot differ in chart type |
| `hconcat` / `vconcat` (this example) | Panels are **different chart types or datasets** but belong in one figure with one caption | One coherent artifact with one theme; use `resolve.scale` to keep unrelated color encodings independent |
| Separate files + LaTeX `subfigure` | Panels need independent placement, sizing, or reuse across papers | Maximum layout control in LaTeX; label styling drifts (LaTeX labels vs figure labels) and panels can render with inconsistent themes |

Rule of thumb: same view repeated → facet; different views, one figure →
concat; panels reused or independently floated → separate files.

Sizing guidance (single- vs double-column widths) lives in
[skills/jiku/references/paper-style-guide.md](../../skills/jiku/references/paper-style-guide.md)
under "Multi-panel figures".

Committed `.vl.json` files are reference outputs. `output.svg` and
`output.meta.json` are generated locally and not committed.

# Jiku examples

Run these commands from the repository root with the [current checkout's Jiku](../README.md#get-started)
on `PATH`. The publication gallery has an explicit intended width for each figure.

## Publication gallery

| Figure | Source | Placement | Preview |
| --- | --- | --- | --- |
| Training curve | [Figure YAML and data](training-curve/) | 85 mm · `paper-compact` | ![Training F1 by epoch and model](../docs/assets/gallery/examples/training-curve.png) |
| Training curve with uncertainty | [Layered Vega-Lite and data](training-curve/#publication-uncertainty-band) | 85 mm · `paper-compact` | ![Training F1 with one standard error](../docs/assets/gallery/examples/training-curve-error-band.png) |
| Ablation | [Horizontal point estimates and standard errors](ablation-bar/#publication-gallery) | 85 mm · `paper-clean` | ![Ablation with error bars and value labels](../docs/assets/gallery/examples/ablation-bar.png) |
| Pareto frontier | [Labeled scatter and non-dominated frontier](pareto-frontier/) | 85 mm · `paper-clean` | ![Score versus latency](../docs/assets/gallery/examples/pareto-frontier.png) |
| Multipanel figure | [Three-panel composition](multipanel-paper-figure/) | 180 mm · `paper-compact` | ![Aligned training, ablation and trade-off panels](../docs/assets/gallery/examples/multipanel-paper-figure.png) |

The gallery uses synthetic example data. For figures based on published tables
or layouts, see the [paper-figure benchmark](../research/paper-figure-benchmark/README.md)
and its [held-out examples](../research/paper-figure-benchmark/holdout/README.md).

### Render the training curve

```bash
jiku lint examples/training-curve/figure.jiku.yaml --layout --strict
jiku render examples/training-curve/figure.jiku.yaml --out examples/training-curve/output.svg
```

### Inspect a composed figure

```bash
jiku lint examples/multipanel-paper-figure/chart.vl.json \
  --rendered --layout --placement paper-double --theme paper-compact --strict
jiku render examples/multipanel-paper-figure/chart.vl.json \
  --theme paper-compact --out examples/multipanel-paper-figure/output.svg
```

Regenerate the gallery and built-in theme previews with `bun run render:gallery`.

## CLI reference examples

These small examples isolate particular flags and recipes:

| Task | References |
| --- | --- |
| Start from an existing spec | [Basic line](basic-line/) · [Custom theme](custom-theme/) |
| Generate charts from tabular data | [Confusion matrix](confusion-matrix/) · [Faceting](faceted-training/) · [Scatter](embedding-scatter/) · [Boxplot](boxplot/) |
| Compare experiments | [Benchmark heatmap](benchmark-heatmap/) · [Run distributions](run-distribution/) |
| Use a chart recipe | [Calibration](calibration-curve/) · [Scaling law](scaling-law/) · [Pareto frontier](pareto-frontier/) |
| Compare styles | [Theme samples](theme-samples/) |

Regenerate all generated reference specs with `bun run examples:regenerate`, or
pass one or more example folder names to regenerate a subset:

```bash
bun run examples:regenerate run-distribution
bun run examples:regenerate --check
```

`--check` compares the generated specs against the checked-in references without
overwriting them. CI runs this check as well as linting the publication gallery
at its target placement. Individual example READMEs show the corresponding Jiku
commands.

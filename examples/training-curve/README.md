# Training curve

The gallery starts from `figure.jiku.yaml`, which defines the columns, theme,
and 85 mm placement. The color legend sits inside the lower-right corner, clear
of the data. Commands below run from the repository root.

```bash
jiku lint examples/training-curve/figure.jiku.yaml --layout --strict
jiku render examples/training-curve/figure.jiku.yaml --out examples/training-curve/output.svg
```

## Publication uncertainty band

`gallery-uncertainty.vl.json` layers lines and a band from the supplied `f1_se`
column. The ribbon represents ±1 standard error, not a confidence interval.

```bash
jiku lint examples/training-curve/gallery-uncertainty.vl.json \
  --rendered --layout --placement paper-single --theme paper-compact --strict
jiku render examples/training-curve/gallery-uncertainty.vl.json \
  --theme paper-compact --out examples/training-curve/output.svg
```

## `infer` reference examples

`data.csv` has one row per epoch and model. `runs.csv` has replicate rows for
`--aggregate`; `data-with-error.csv` contains precomputed standard errors.

## Line chart (clean data)

```bash
jiku infer examples/training-curve/data.csv \
  --chart line \
  --x epoch \
  --y f1 \
  --color model \
  --title "Training F1" \
  --spec-out examples/training-curve/chart.vl.json
```

## Line chart with mean aggregation (raw runs)

```bash
jiku infer examples/training-curve/runs.csv \
  --chart line \
  --x epoch \
  --y f1 \
  --color model \
  --aggregate mean \
  --title "Training F1 (mean over runs)" \
  --spec-out examples/training-curve/chart-aggregate.vl.json
```

## Line chart with error band

`f1_se` is a symmetric standard-error magnitude. On `--chart line`, `--error-band` generates a layered spec: a shaded `errorband` layer (`extent: "stderr"`, `opacity: 0.25`) drawn behind a `line` layer — the shaded uncertainty band expected for learning curves. Error **bars** (per-point whiskers) are different: on `bar`, `scatter`, and `area` charts the same flag maps to `encoding.yError` instead. Do not combine with `--aggregate`.

```bash
jiku infer examples/training-curve/data-with-error.csv \
  --chart line \
  --x epoch \
  --y f1 \
  --color model \
  --error-band f1_se \
  --title "Training F1 with standard error" \
  --spec-out examples/training-curve/chart-error-band.vl.json
```

## Render

```bash
jiku render examples/training-curve/chart.vl.json \
  --theme paper-clean \
  --format svg \
  --out examples/training-curve/output.svg
```

## Lint

```bash
jiku lint examples/training-curve/chart.vl.json --profile paper
```

Committed `.vl.json` files are reference outputs from the commands above. `output.svg` is generated locally and not committed.

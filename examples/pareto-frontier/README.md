# Pareto frontier (template)

Quality/resource trade-off scatter: each point is a model, x is a resource metric (latency, parameters, FLOPs, cost), y is a quality score. Points to the upper-left dominate: they are better and cheaper. Typical ML paper uses: accuracy vs latency, score vs parameter count, loss vs FLOPs.

The `--frontier max-y-min-x` line connects the non-dominated points (no other point has lower-or-equal x and a higher y). The frontier is computed by the CLI from the CSV rows when the spec is generated and embedded inline in the spec; the scatter and label layers still read `data.csv`, so regenerating the spec after editing the data also refreshes the frontier.

```bash
jiku template pareto-frontier examples/pareto-frontier/data.csv \
  --x latency_ms \
  --y score \
  --label model \
  --color family \
  --size params_b \
  --x-scale log \
  --frontier max-y-min-x \
  --title "Score vs latency" \
  --spec-out examples/pareto-frontier/out.vl.json
```

Use `--x-scale log` whenever the resource axis spans an order of magnitude or more. Keep `--label` to a handful of points; dense labels overlap at paper sizes.

## Render

```bash
jiku render examples/pareto-frontier/chart.vl.json \
  --theme paper-clean \
  --format svg \
  --out examples/pareto-frontier/output.svg
```

`chart.vl.json` is the gallery version, tuned for an 85 mm placement. The template
command writes the unstyled starting point to `out.vl.json`. If the CSV changes, use
the regenerated frontier layer to refresh the inline frontier points in `chart.vl.json`.

Check the gallery version at its intended width and refresh its preview:

```bash
jiku lint examples/pareto-frontier/chart.vl.json --rendered --theme paper-clean --width-mm 85 --strict
jiku render examples/pareto-frontier/chart.vl.json --theme paper-clean --scale 2 \
  --out docs/assets/gallery/examples/pareto-frontier.png
```

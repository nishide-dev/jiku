# Jiku

Build figures for papers from CSV or JSON. Keep the chart, theme, and intended
placement in a `.jiku.yaml` file, check the rendered figure at that width, then
export SVG, PDF, or PNG. Jiku also accepts [Vega-Lite](https://vega.github.io/vega-lite/)
and [Vega](https://vega.github.io/vega/) specs for figures that need custom composition.

![Three aligned paper panels: training, ablation and latency trade-off](docs/assets/gallery/examples/multipanel-paper-figure.png)

[Get started](#get-started) · [Examples](examples/README.md) · [Agent guide](skills/jiku/SKILL.md) · [Releases](https://github.com/nishide-dev/jiku/releases)

## Get started

The workflow below is for `main`. To try it, install from this checkout with
[Bun](https://bun.sh) (version in [`.bun-version`](.bun-version)) and Node.js:

```bash
git clone https://github.com/nishide-dev/jiku.git
cd jiku
bun install --frozen-lockfile
bash scripts/install.sh --from-repo
export PATH="$HOME/.local/bin:$PATH"
jiku doctor
```

For the published CLI, use the [latest release](https://github.com/nishide-dev/jiku/releases/latest)
and its tagged documentation. The installer installs the CLI and Vega renderer shims:

```bash
curl -fsSL https://raw.githubusercontent.com/nishide-dev/jiku/main/scripts/install.sh | bash
```

### 1. Define the figure

Start from the [training-curve example](examples/training-curve/figure.jiku.yaml).
This is a minimal `.jiku.yaml` for a CSV with `epoch`, `f1`, and `model` columns:

```yaml
version: 1
data: data.csv
chart: line
points: true
width: 240
height: 120
theme: paper-compact
placement: paper-single
encoding:
  x: { field: epoch, title: Epoch }
  y: { field: f1, title: F1 }
  color:
    field: model
    title: Model
    legend: { orient: bottom-right }
```

YAML v1 supports single-panel line, scatter, and bar charts. Relative data and
custom JSON theme paths are resolved from the figure file. Use
`encoding.color.legend.orient` to place the color key inside or outside the plot. See the
[examples](examples/README.md) for layered plots and figure composition.

### 2. Check at the final size

```bash
jiku lint examples/training-curve/figure.jiku.yaml --layout --strict
```

YAML inputs run rendered lint automatically. For Vega and Vega-Lite JSON, add
`--rendered` and pass the theme and placement you intend to use:

```bash
jiku lint examples/pareto-frontier/chart.vl.json \
  --rendered --layout --placement paper-single --theme paper-clean
```

`paper-single` (85 mm) and `paper-double` (180 mm) use an 8 pt minimum.
Set `--width-mm` and `--min-font-pt` for your publication's actual requirements.
Rendered lint checks text size, crowded or rotated tick labels, and large or
repeated legends. `--layout` reports the placed canvas, plot and legend frames,
and gaps in millimeters. Use `--json` for machine-readable results.

### 3. Export and place the figure

```bash
jiku render examples/training-curve/figure.jiku.yaml --out training.svg
```

The output extension selects SVG, PDF, or PNG. Render also writes a `.meta.json`
sidecar with the renderer versions and applied settings. Use the checked width
when placing the figure in the paper.

## Examples

| Training curve | Ablation with standard error | Quality–latency trade-off |
| --- | --- | --- |
| [![Training F1 by epoch and model](docs/assets/gallery/examples/training-curve.png)](examples/training-curve/) | [![Ablation scores with standard error](docs/assets/gallery/examples/ablation-bar.png)](examples/ablation-bar/) | [![Scores, latency and Pareto frontier](docs/assets/gallery/examples/pareto-frontier.png)](examples/pareto-frontier/) |

See the [publication gallery](examples/README.md) for exact commands. The
[reproduction benchmark](research/paper-figure-benchmark/README.md) provides
source links, comparable SVGs, and the measurements behind `paper-compact`.

## CLI reference

| Command | Use it to |
| --- | --- |
| `lint` | Check a spec, measure its rendering, and inspect placement geometry |
| `render` | Export a figure with a built-in theme or a custom JSON theme |
| `infer` | Draft a Vega-Lite spec from CSV or JSON |
| `template` | Start from a chart recipe or compose multiple panels |
| `themes list`, `themes show` | Discover built-in themes and inspect their settings |
| `doctor` | Check the runtime and renderer installation |

Use `jiku <command> --help` for options. Theme selection is separate from the
publication placement and the static lint profile.

## Contributing

```bash
bun install --frozen-lockfile
bun run check
bun test
bun run typecheck
```

Run `bun run render:gallery` to lint and refresh the featured figures and theme
previews. The [examples index](examples/README.md) also lists the focused CLI
reference examples used by tests.

## License

[MIT](LICENSE). Third-party components retain their own licenses; see the
[palette attributions](docs/palettes.md).

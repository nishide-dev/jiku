# Jiku

CLI for building publication-ready figures from CSV/JSON with [Vega-Lite](https://vega.github.io/vega-lite/). Generate specs with `infer`, apply paper themes, lint for common figure issues, and render to SVG, PNG, or PDF.

## Requirements

- [Bun](https://bun.sh) `1.3.14` (see [`.bun-version`](.bun-version))
- Node.js and Vega CLI binaries for rendering (`vl2svg`, `vl2png`, `vl2pdf`, … — checked by `doctor`)

## Install

Install `jiku` to `~/.local/bin` (includes Vega CLI shims for svg/png/pdf):

```bash
curl -fsSL https://raw.githubusercontent.com/nishide-dev/jiku/main/scripts/install.sh | bash
```

Open a new shell (or add `~/.local/bin` to your PATH), then verify:

```bash
jiku doctor
```

The installer downloads **GitHub Release** tarballs for your platform ([latest release](https://github.com/nishide-dev/jiku/releases/latest)).

Pin a version:

```bash
curl -fsSL https://raw.githubusercontent.com/nishide-dev/jiku/main/scripts/install.sh | bash -s -- --version 0.3.0
```

Develop from a clone or a locally built tarball:

```bash
bash scripts/install.sh --from-repo
bash scripts/build-release-tarball.sh --version 0.1.3 --target darwin-arm64
bash scripts/install.sh --from-tarball dist/release/jiku-0.1.3-darwin-arm64.tar.gz
```

## Development setup

```bash
bun install
bun run check
bun test
```

After install (`bash scripts/install.sh --from-repo` for contributors):

```bash
jiku --help
```

## Quick start

Render the hand-written line chart example:

```bash
bun run render:example
```

Generate a training curve from CSV, then render:

```bash
bun run infer:training-curve
bun run render:training-curve
```

More examples live under [`examples/`](examples/README.md).

## Figure previews

Same [basic-line](examples/basic-line/chart.vl.json) spec with every built-in theme (`--format png --scale 2`). Palette sources: [docs/palettes.md](docs/palettes.md).

| | | | |
|:---:|:---:|:---:|:---:|
| ![paper-clean](docs/assets/gallery/themes/paper-clean.png) | ![acl-clean](docs/assets/gallery/themes/acl-clean.png) | ![neurips-clean](docs/assets/gallery/themes/neurips-clean.png) | ![nature-soft](docs/assets/gallery/themes/nature-soft.png) |
| `paper-clean` | `acl-clean` | `neurips-clean` | `nature-soft` |
| ![shadcn-light](docs/assets/gallery/themes/shadcn-light.png) | ![shadcn-dark](docs/assets/gallery/themes/shadcn-dark.png) | ![monochrome-print](docs/assets/gallery/themes/monochrome-print.png) | ![poster-dark](docs/assets/gallery/themes/poster-dark.png) |
| `shadcn-light` | `shadcn-dark` | `monochrome-print` | `poster-dark` |

Regenerate: `bun run render:gallery`

## Commands

| Command | Purpose |
|---------|---------|
| `infer` | Build a Vega-Lite spec from CSV/JSON + chart options |
| `template` | Build layered ML figure specs (heatmap labels, Pareto frontier, scaling law, calibration, multipanel) |
| `render` | Render a spec to SVG, PNG, or PDF with an optional theme |
| `lint` | Check a spec against paper-oriented lint profiles (`--domain ml` for ML-paper rules) |
| `themes` | List built-in themes or `show` a built-in / custom JSON file |
| `doctor` | Verify render toolchain dependencies |

Example:

```bash
jiku infer data.csv \
  --chart line \
  --x epoch \
  --y f1 \
  --color model \
  --spec-out figures/f1.vl.json

jiku render figures/f1.vl.json \
  --theme paper-clean \
  --format svg \
  --out figures/f1.svg

jiku lint figures/f1.vl.json --profile paper
```

### Check figures at their publication size

Add `--rendered` to standalone `lint` to render and measure the figure in memory. Use the
same theme as in `render`, and set `--width-mm` to the final placed width (for example,
your LaTeX column width):

```bash
jiku lint figures/f1.vl.json --rendered --theme paper-clean --width-mm 85
```

Use `--placement paper-single` (85 mm) or `--placement paper-double` (180 mm) for
common paper layouts. Both use an 8 pt minimum. Explicit `--width-mm` and
`--min-font-pt` override the corresponding preset values independently. These
are layout defaults: use the actual width and minimum from your venue when they
differ. Placement is separate from the style theme (`--theme`) and the static
lint profile (`--profile`).

This adds warnings for legends spanning at least 40% of figure height (or 35% of
width when not placed above or below the plot), axis tick labels tilted 45° or
more, and overlapping tick-label bounding boxes. When titled symbol legends
across panels use matching scales or source fields and show the same ordered
entries and symbol styles, it suggests sharing one key if they describe the same series.
With `--width-mm` or `--placement`, it also checks the smallest visible text against `--min-font-pt`
(default: 8 pt). That estimate uses the whole exported width, including guides and
padding. The text-size check uses the same SVG renderer as `jiku render`, so
it requires `vl2svg` or `vg2svg` (see `jiku doctor`).

Apply the suggested change and rerun the same command to confirm the warning clears.
Use `--json` for machine-readable diagnostics or `--strict` to fail on warnings.
For Vega or Vega-Lite JSON, `lint` checks only the specification unless `--rendered` is set.

Add `--layout` to inspect the placed canvas, plot and legend frames, plot-to-plot
and legend-to-plot gaps, and the distance from plot frames to the canvas edges.
All dimensions are in millimeters; the insets and gaps include space used by
axes, titles, and other guides. The report is informational. `--json` exposes it
as `layout`; frames not recognized in the SVG are omitted.

```bash
jiku lint examples/multipanel-paper-figure/chart.vl.json \
  --rendered --layout --placement paper-double --theme paper-clean
```

### Use a compact paper theme

`--theme paper-compact` uses the Paper Clean fonts and palette with tighter
canvas, panel, axis, title, and legend spacing. Explicit spacing in the spec
takes precedence. Check the result with `--layout` at the intended width before
using it in a paper.

```bash
jiku lint examples/multipanel-paper-figure/chart.vl.json \
  --rendered --layout --placement paper-double --theme paper-compact
```

See the [fixed-width comparison](research/paper-figure-benchmark/compact-measurements.json)
against `paper-clean`.

### Keep a figure in one YAML file

For a single-panel line, scatter, or bar chart, put the data path, encodings,
theme, and intended placement in a versioned `.jiku.yaml` file. See the
[`training-curve` example](examples/training-curve/figure.jiku.yaml).

```bash
jiku lint examples/training-curve/figure.jiku.yaml --strict
jiku render examples/training-curve/figure.jiku.yaml --out training.svg
```

Version `1` requires `data` (a local CSV or JSON array), `chart`, `encoding.x`,
`encoding.y`, `theme`, and `placement`. Encodings take a `field` and optional
`type` and `title`; `encoding.color`, figure `title`, pixel `width` and `height`,
and line `points` are optional. Data and custom JSON theme paths are relative to
the YAML file. `lint` measures YAML figures automatically. `render` records the
resolved theme and intended placement in the sidecar; set the physical width
when placing the output in your document. An explicit `--theme` takes precedence
over the YAML theme, and lint placement flags can be used to check alternate sizes.

### `template` highlights

- **Templates:** `benchmark-heatmap`, `pareto-frontier`, `scaling-law`, `calibration-curve`, `violin`, `ecdf`, `multipanel`
- **Options:** template-specific field flags (`--x`, `--y`, `--score`, `--frontier`, `--fit`, `--bandwidth`, `--panel`, …) plus shared `--title`, `--width`, `--height`, `--spec-out`, `--out`, `--theme`
- **`multipanel`:** composes existing `.vl.json` files with `--panel <spec>:<label>[:<title>]` (repeatable); no CSV argument

```bash
jiku template scaling-law examples/scaling-law/data.csv \
  --x flops \
  --y loss \
  --x-scale log \
  --fit regression \
  --spec-out figures/scaling.vl.json
```

### `infer` highlights

- **Charts:** `line`, `bar`, `scatter`, `area`, `heatmap`, `boxplot`
- **Options:** `--x`, `--y`, `--color`, `--facet`, `--aggregate`, `--error-band`, type overrides, `--inline-data`
- **Output:** writes `.vl.json`; optionally renders with `--out` (`.svg`, `.png`, `.pdf`) and `--theme`

See [`examples/`](examples/) for copy-paste commands. Regenerate infer-based specs with `bun run infer:examples`; template-based specs with `bun run template:examples`.

### Output formats

Default for papers is **SVG** (canonical, diff-friendly). Use **PDF** for LaTeX submission and **PNG** for README or slides.

```bash
jiku render chart.vl.json --format pdf --out figure.pdf
jiku render chart.vl.json --out figure.png --scale 2
```

`infer --out` accepts `.svg`, `.png`, or `.pdf` with the same `--format` / `--scale` options.

### Custom themes

Pass a path to a theme JSON file instead of a built-in name:

```bash
jiku render chart.vl.json \
  --theme path/to/theme.json \
  --format svg \
  --out figure.svg
```

Format and example: [`examples/custom-theme/`](examples/custom-theme/) and [`docs/superpowers/specs/2026-06-04-vega-paper-custom-themes-design.md`](docs/superpowers/specs/2026-06-04-vega-paper-custom-themes-design.md).

## AI Skill

Agents can follow [`skills/jiku/SKILL.md`](skills/jiku/SKILL.md) for infer-first workflows, lint revision loops, and figure meta sidecars.

| Reference | Topic |
|-----------|-------|
| [chart-selection.md](skills/jiku/references/chart-selection.md) | Chart types, decision guide, modifiers |
| [theme-catalog.md](skills/jiku/references/theme-catalog.md) | Built-in themes and selection |
| [paper-style-guide.md](skills/jiku/references/paper-style-guide.md) | Lint profiles, sizes, LaTeX notes |
| [vega-lite-patterns.md](skills/jiku/references/vega-lite-patterns.md) | Hand-written specs and `render` |

All agent workflows use the installed `jiku` CLI — see `SKILL.md` for copy-paste commands.

## Development

| Script | Description |
|--------|-------------|
| `bun run check` | Biome lint/format check (CI) |
| `bun run check:fix` | Apply safe Biome fixes and formatting |
| `bun test` | Run tests |
| `bun run typecheck` | TypeScript check |
| `bun run build` | Build workspace packages |
| `bun run install:smoke` | Test install.sh + render from shims |
| `bun run infer:examples` | Regenerate committed example specs |
| `bun run template:examples` | Regenerate template-generated example specs |
| `bun run render:gallery` | Regenerate README gallery PNGs |

Note: `bun run check` is **code** quality (Biome). `jiku lint` is **figure spec** quality (Vega-Lite).

## Repository layout

```text
packages/cli/      jiku CLI
packages/themes/   eight built-in themes (paper, ACL, NeurIPS, shadcn, nature, poster, monochrome)
skills/            agent skills (jiku workflow)
examples/          sample data, reference specs, and READMEs
docs/              product roadmap and founding design (`roadmap.md`, `initial-design.md`)
docs/superpowers/  design specs and implementation plans
```

## License

[MIT](LICENSE). Bundled third-party components (Vega, Vega-Lite and the palettes listed in [docs/palettes.md](docs/palettes.md)) keep their own licenses.

Current release: [v0.3.0](https://github.com/nishide-dev/jiku/releases/tag/v0.3.0).

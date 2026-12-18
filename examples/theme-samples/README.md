# Theme Samples

Committed theme PNGs for README live under [`docs/assets/gallery/themes/`](../../docs/assets/gallery/themes/). This folder is for **local SVG** comparison via `bun run render:theme-samples` (gitignored).

All previews render the same [synthetic validation curves](comparison.vl.json), so
colors, typography, and grid styling can be compared directly. The four series
also use different line styles so they can be distinguished in grayscale.

| Llama | shadcn Dark |
| --- | --- |
| ![Llama theme on four validation curves](../../docs/assets/gallery/themes/llama.png) | ![shadcn Dark theme on four validation curves](../../docs/assets/gallery/themes/shadcn-dark.png) |

SVG outputs in this folder are **not committed** (nor sibling `*.meta.json` sidecars). Generate them locally with the commands below or `bun run render:theme-samples` from the repo root.

## Render one theme

```bash
jiku render examples/theme-samples/comparison.vl.json \
  --theme paper-clean \
  --format svg \
  --out examples/theme-samples/paper-clean.svg
```

Replace `--theme` and `--out` with any row from the table.

## All built-in themes

| `--theme` | Typical use |
|-----------|-------------|
| `paper-clean` | General academic paper (default) |
| `paper-compact` | Paper Clean typography and palette with tighter spacing |
| `llama` | [Blue and slate from Sumi Diagram's Llama theme](../../docs/assets/gallery/themes/llama.png) |
| `acl-clean` | ACL / EMNLP narrow two-column layout |
| `neurips-clean` | NeurIPS / ICML single-column ML paper |
| `shadcn-light` | Light web / dashboard |
| `shadcn-dark` | Dark web / demo |
| `nature-soft` | Biomedical / Nature-style journal |
| `monochrome-print` | Grayscale print (pair with `jiku lint --profile print`) |
| `poster-dark` | Dark poster or slide |

## Render all themes

From the repo root:

```bash
bun run render:theme-samples
```

Writes `examples/theme-samples/<theme-name>.svg` and sibling `<theme-name>.meta.json` for each built-in theme.

## Lint before print themes

For B&W output, lint with the print profile first:

```bash
jiku lint examples/theme-samples/comparison.vl.json --profile print
```

See [Theme catalog](../../skills/jiku/references/theme-catalog.md) for selection guidance.

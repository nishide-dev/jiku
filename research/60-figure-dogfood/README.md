# Figure dogfood baseline (#60)

| Case | Target | First pass → comparison | Historical observation before #62 |
| --- | ---: | --- | --- |
| [Narayan Fig. 3](narayan-fig3/README.md) | 85 mm | Inferred lines → marked lines with explicit domains | All 9 coordinates match Tables 5–6; the exported SVG has 9.19 pt minimum text. No rendered warnings after revision. |
| [Micheli Fig. 2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/micheli25a/micheli25a.pdf#page=8) | 180 mm | [Inferred facet](micheli-fig2/baseline.svg) → [four-column layout](micheli-fig2/shared.svg) | Seven panels, 35 lines and 35 overlapping synthetic SE bands, independent y scales and one shared key below the grid. The 4.36 pt text warning clears; the bottom key still triggers `rendered-legend-large` (70% width, 7% height). |
| [Bisht Fig. 2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) | 180 mm | [Three repeated keys](bisht-fig2/repeated.svg) → [one shared key](bisht-fig2/shared.svg) | All 135 SVG points retain their local coordinates and colors. The repeated layout triggers no rendered warning; the shared layout triggers `rendered-legend-large` (90% width, 10% height). |

Micheli and Bisht are layout exercises with invented values and method names. The Micheli bands show the generated `estimate ± se`, not uncertainty measured from experimental runs. The Micheli key is below the entire grid; the eighth cell is empty. At review time all six specs produced a static `size-missing` warning. The compound size check now recognizes the explicit view dimensions (#67).

With the current checkout's `jiku` on `PATH`, regenerate and check the synthetic cases from the repository root:

```sh
python3 research/60-figure-dogfood/synthetic.py
python3 research/60-figure-dogfood/verify-synthetic.py
python3 research/60-figure-dogfood/narayan-fig3/verify.py
```

The generator uses the workspace's Biome and the `paper-double` placement. The SVG checks compare both edges of every Micheli uncertainty band against the inputs, verify that all 135 Bisht marker positions and colors survive legend consolidation, and check both Narayan versions against the nine published coordinates. The [Narayan notes](narayan-fig3/README.md) describe how to regenerate its inputs and renditions.

## Independent review and repeat run

Use the same CSV, theme, and placement for the next run so the effect of the tooling changes can be measured. Give each criterion 0 (fails), 1 (partially meets) or 2 (fully meets):

- **Data fidelity:** source/synthetic labeling is accurate; coordinates, series and interval values are preserved.
- **Readability:** at least 8 pt at the target width; labels, units and the meaning of intervals are clear.
- **Layout:** legends apply to the intended panels without unnecessary copies, and axes and marks do not collide.
- **Reproducibility:** the inputs, settings, commands and verification regenerate the figure.

### Independent scores

A separate AI reviewer inspected all six SVGs and regenerated them byte-for-byte
in its review environment. The minimum font size below is measured from each
published SVG (`font-size / viewBox width × target mm × 72 / 25.4`), so it can
differ from the historical lint estimates.

| Variant | Fidelity | Readability | Layout | Reproducibility | Total | Min. text |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Narayan baseline | 2 | 1 | 2 | 2 | 7/8 | 6.01 pt |
| Narayan revised | 2 | 2 | 2 | 2 | 8/8 | 9.19 pt |
| Micheli baseline | 2 | 0 | 1 | 2 | 5/8 | 4.48 pt |
| Micheli shared | 2 | 2 | 2 | 2 | 8/8 | 8.92 pt |
| Bisht repeated | 2 | 2 | 1 | 2 | 7/8 | 11.52 pt |
| Bisht shared | 2 | 2 | 2 | 2 | 8/8 | 12.15 pt |

- **Narayan:** Both versions preserve all nine coordinates from Tables 5–6. The revision marks observations and clarifies accuracy using percent ticks.
- **Micheli:** Both versions preserve all 35 curves and interval bounds. The baseline gives the smallest-range scenarios almost no vertical space and does not explain the shading. The revision uses independent y scales and labels the synthetic standard error.
- **Bisht:** Both versions preserve all 135 marker positions and colors. The bottom shared legend removes two copies and places the x-axes directly below the marks.

### #62 repeat run

Rebuilt Jiku with the legend changes and reran `jiku lint --rendered --theme paper-clean --width-mm <target> --json` on the same specs. The table lists rendered diagnostics only; no lint errors occurred.

| Case | Before #62 | After #62 |
| --- | --- | --- |
| Narayan, initial / revised | Small text / none | Small text / none; 9 SVG coordinates still match the tables |
| Micheli, inferred / shared | Large side legend and small text / large bottom legend | Large side legend and small text / none |
| Bisht, repeated / shared | None / large bottom legend | Equivalent legend repeated 3 times / none |

Follow-ups: [compound dimensions and generated axis titles](https://github.com/nishide-dev/jiku/issues/67) and [automated coordinate checks for baseline lines and uncertainty bands](https://github.com/nishide-dev/jiku/issues/68).

# Paper Compact holdout (#75)

The three source figures were reserved during the [development benchmark](../README.md).
Both themes were run on each identical spec at its intended width, using Jiku
built from `b7b5bdf`. Theme settings were fixed before the comparison. Each case
was authored as one Vega-Lite spec with no further spec edits after the first
render; Jiku's public `render` and `lint --rendered --layout` commands handled
rendering and inspection.

| Case | Width | Height, Clean → Compact | Largest plot width | Smallest SVG text | Previews |
| --- | ---: | ---: | ---: | ---: | --- |
| MAE Fig. 5 | 85 mm | 92.43 → 90.67 mm | 67.87 → 70.00 mm | 10.08 → 10.39 pt | [Clean](mae-paper-clean.svg) · [Compact](mae-paper-compact.svg) |
| FlashAttention-2 Fig. 5(c) | 85 mm | 75.27 → 72.93 mm | 70.41 → 72.15 mm | 7.98 → 8.18 pt | [Clean](flashattention2-paper-clean.svg) · [Compact](flashattention2-paper-compact.svg) |
| t-SNE Fig. 2 layout | 180 mm | 133.58 → 132.53 mm | 82.89 → 86.54 mm | 13.43 → 14.02 pt | [Clean](tsne-layout-paper-clean.svg) · [Compact](tsne-layout-paper-compact.svg) |

## Provenance and remaining design work

- **[MAE Fig. 5, p. 4](https://arxiv.org/pdf/2111.06377v3#page=4):** transcribed
  all 20 printed accuracies. The two vertically stacked line panels have separate
  accuracy scales, as in the source. The replot puts the protocol in each panel
  heading and uses a smaller tick set rather than annotating every point. Both
  themes pass lint. The vertical plot gap shrinks from 23.92 to 21.33 mm; the
  repeated x-axis title still uses space and is a candidate for manual removal.
- **[FlashAttention-2 Fig. 5(c), p. 11](https://arxiv.org/pdf/2307.08691v1#page=11):**
  transcribed the 29 printed throughput values for the causal, head-dimension-64
  A100 test. Grouping uses `xOffset`; the 16k PyTorch value stays missing and is
  displayed as `OOM`. The replot uses a shared key below the plot and omits bar
  value labels. On this run the compact version clears `rendered-text-too-small`;
  the clean version is just below the 8 pt minimum. The five-method legend still
  occupies three rows at 85 mm.
- **[t-SNE Fig. 2, PDF p. 12](https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf#page=12):**
  the original coordinates were not available for this study. The synthetic
  generator uses 400 paired IDs in ten classes and contrasts a clustered view
  with an overlapping view. The replot uses two square axisless panels side by
  side and a shared class key; the original stacks the panels. The horizontal
  gap shrinks from 9.47 to 4.95 mm. Both themes report `inline-data-large` for
  the 800 inline rows; neither reports a rendered warning.

All three compact renditions get modestly shorter while gaining plot width. No
new collision warning appeared, and visual inspection did not find a reason to
change the plot dimensions or theme defaults. The FlashAttention-2 result is
close enough to the threshold that local fonts and the final width still matter.

## Reproduce

With Jiku on `PATH` and the workspace dependencies installed, run:

```sh
python3 research/paper-figure-benchmark/holdout/run-holdout.py
```

The runner generates the three Vega-Lite specs, both SVGs per case, and the
[full measurements and diagnostics](measurements.json).

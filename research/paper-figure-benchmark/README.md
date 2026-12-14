# Paper figure reproduction benchmark

This benchmark follows [Sumi's reproduction-and-dogfood workflow](https://github.com/nishide-dev/sumi-diagram/tree/main/research/151-dogfood-v0.5) and complements Jiku's [fixed-sample survey](../58-figure-survey/README.md). The source shortlist covers 50 numbered figures across five groups: [scaling and training](notes/scaling.md), [efficiency](notes/efficiency.md), [evaluation and ablation](notes/evaluation.md), [multiple panels](notes/multipanel.md), and [statistical plots](notes/statistical.md). This is a curated design catalog rather than a frequency estimate.

## Before and after at publication width

Each case has the source, figure/panel reference, chart-making notes and edit count in `case.json`. “Table” means selected published values, not necessarily every series in the original figure. Synthetic cases are visibly labeled in the SVG. Both variants use the same inline observations, theme and intended placement. The benchmark uses the Jiku CLI built from `dd6a746`; the starting specs are manually authored unless the individual case notes say otherwise.

| Source case | Data | Width | Smallest SVG text (pt) | SVG height (mm) | Previews |
| --- | --- | ---: | ---: | ---: | --- |
| EfficientNet model size | Table | 180 mm | 8.40 → 9.66 | 90.00 → 106.57 | [Before](cases/efficiency-efficientnet-size/baseline.svg) · [After](cases/efficiency-efficientnet-size/revised.svg) |
| FlashAttention runtime | Table | 85 mm | 5.42 → 8.16 | 48.50 → 81.08 | [Before](cases/efficiency-flashattention-runtime/baseline.svg) · [After](cases/efficiency-flashattention-runtime/revised.svg) |
| BYOL augmentations | Table | 85 mm | 4.19 → 9.24 | 51.70 → 71.96 | [Before](cases/evaluation-byol-augmentations/baseline.svg) · [After](cases/evaluation-byol-augmentations/revised.svg) |
| DINO collapse study | Synthetic | 180 mm | 6.05 → 9.51 | 58.97 → 82.45 | [Before](cases/evaluation-dino-collapse/baseline.svg) · [After](cases/evaluation-dino-collapse/revised.svg) |
| Kornblith layer similarity | Synthetic | 180 mm | 6.62 → 12.47 | 63.27 → 143.34 | [Before](cases/multipanel-kornblith-similarity/baseline.svg) · [After](cases/multipanel-kornblith-similarity/revised.svg) |
| Ovadia dataset shift | Synthetic | 180 mm | 6.40 → 10.80 | 95.76 → 103.49 | [Before](cases/multipanel-ovadia-shift/baseline.svg) · [After](cases/multipanel-ovadia-shift/revised.svg) |
| Chinchilla projections | Table | 180 mm | 9.08 → 9.28 | 84.12 → 65.73 | [Before](cases/scaling-chinchilla-projections/baseline.svg) · [After](cases/scaling-chinchilla-projections/revised.svg) |
| Pythia epoch boundary | Synthetic | 85 mm | 7.89 → 9.94 | 67.02 → 76.10 | [Before](cases/scaling-pythia-epoch/baseline.svg) · [After](cases/scaling-pythia-epoch/revised.svg) |
| Gal & Ghahramani uncertainty | Synthetic | 85 mm | 5.44 → 10.71 | 64.93 → 83.11 | [Before](cases/statistical-gal-fig2/baseline.svg) · [After](cases/statistical-gal-fig2/revised.svg) |
| Guo reliability diagram | Synthetic | 85 mm | 5.64 → 10.13 | 90.06 → 97.00 | [Before](cases/statistical-guo-fig1/baseline.svg) · [After](cases/statistical-guo-fig1/revised.svg) |

## Implications for compact layout

- All 10 revisions reach 8 pt in the exported SVG, compared with 2 baselines. Nine revisions grow taller at fixed width. Chinchilla is the compact positive control: the tighter panel gap and shorter plot trim 18.39 mm while keeping text above the minimum and the log scales intact.
- The Kornblith case trades height for square cells and a shared colorbar. A simple height target would miss that context. For the next diagnostic, measure plot width, visible guides and overall placed height separately; an empty corner or sparse data should not count as a defect by itself.
- Keep collision findings even when text size passes: the original repeat run reported tick-label overlap in revised BYOL. In that run, revised FlashAttention, Pythia, and Guo also warned about text despite meeting 8 pt in the exported SVG. With the [SVG measurement fix](https://github.com/nishide-dev/jiku/issues/72), the installed CLI no longer warns about text for those three revisions; it still warns for their undersized baselines (5.42, 7.89, and 5.64 pt respectively). The saved measurements record the original benchmark run.
- Reserve [MAE Fig. 5](notes/evaluation.md), [FlashAttention-2 Fig. 5(c)](notes/efficiency.md), and [t-SNE Fig. 2](notes/statistical.md) for a future pass with fixed rules. They have not been used to tune these ten revisions.

## Rerun

With Jiku on `PATH`, run from the repository root:

```sh
python3 research/paper-figure-benchmark/run.py
```

The runner writes both SVGs and [measurements.json](measurements.json), including separate lint diagnostics and SVG-derived dimensions. `--measure-only` reuses the saved SVGs. Physical dimensions come from scaling the SVG's viewBox to the declared width. Plot coverage is an estimate from recognized Vega plot frames; `null` means the frame pattern was not recognized. The footprint measures and edit counts support comparison, not a single quality score.

## Paper Compact theme comparison (#74)

Run `python3 research/paper-figure-benchmark/compare-compact.py` to compare both themes on exactly the same ten revised specs and two gallery examples. The [results](compact-measurements.json) combine placed dimensions from lint with the minimum font size from exported SVG. All 12 cases stayed above 8 pt and gained plot width; 9 used less vertical space. No new label collision warning appeared. The existing BYOL warning remained.

At 180 mm, the multipanel gallery shrank from 64.05 to 62.64 mm tall while each plot gained 1.57 mm of width. At 85 mm, the Pareto plot widened from 47.58 to 49.87 mm, but the figure grew from 65.75 to 67.55 mm tall and the installed CLI flagged a large legend. These trade-offs make the theme suitable as an opt-in choice that can be checked at the final placement width. See the [three-case holdout](holdout/README.md) for the comparison on figures not used to tune the theme.

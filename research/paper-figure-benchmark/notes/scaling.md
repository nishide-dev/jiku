# Scaling laws and training curves

## Which numbered figures are benchmark candidates?

### Takeaway

The ten candidates cover power-law summaries, comparisons of training trajectories, compute-optimal projections, and threshold-annotated learning curves. Figure numbers refer to the checked arXiv versions below. Availability refers to numerical plot data, not access to the paper.

### Cited findings

| # | Paper and checked source | Figure and panel | Plot / design feature | Numerical data availability |
|---|---|---|---|---|
| 1 | Kaplan et al. (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/html/2001.08361v1#S1.F1) | Fig. 1, all three panels | Parallel views of test loss against compute, dataset size, and non-embedding parameter count; compare power laws without conflating the three x units. | Fit equations published in [Section 1.2](https://arxiv.org/html/2001.08361v1#S1.SS2); underlying samples unknown. |
| 2 | Kaplan et al. (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/html/2001.08361v1#S1.F2) | Fig. 2, single panel | Overlaid training runs by model size; assess how quickly differently sized models reach comparable losses. | Unknown. |
| 3 | Kaplan et al. (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/html/2001.08361v1#S4.F9) | Fig. 9, left and right | Fixed-data loss curves flatten with model size (left); overfitting is collapsed against a rescaled model-size/data ratio with a fitted line (right). | Fit coefficients in [Table 2](https://arxiv.org/html/2001.08361v1#S4.T2); underlying samples unknown. |
| 4 | Hoffmann et al. (2022), [Training Compute-Optimal Large Language Models (Chinchilla)](https://arxiv.org/html/2203.15556v1#S1.F1) | Fig. 1, single panel | Overlay predicted compute-optimal model sizes from three approaches and Kaplan, with named model references; overlapping fits and labels stress the layout. | [Table 1](https://arxiv.org/html/2203.15556v1#S1.T1) gives model sizes/token counts and [Table 2](https://arxiv.org/html/2203.15556v1#S3.T2) gives fitted exponents; complete plotted series unknown. |
| 5 | Hoffmann et al. (2022), [Chinchilla](https://arxiv.org/html/2203.15556v1#S3.F2) | Fig. 2, center and right | Paired log-log projections share a compute axis; parameters and tokens have different y units. These panels follow the training-envelope analysis shown at left. | [Table 3](https://arxiv.org/html/2203.15556v1#S3.T3) provides nine Approach 1 projections; raw training traces unknown. |
| 6 | Hoffmann et al. (2022), [Chinchilla](https://arxiv.org/html/2203.15556v1#S3.F3) | Fig. 3, left | IsoFLOP profiles show final loss versus model size at fixed compute. Each fitted valley marks a different optimum. | The paper documents the fit and budgets; exact profile samples unknown. |
| 7 | Hoffmann et al. (2022), [Chinchilla](https://arxiv.org/html/2203.15556v1#S3.F4) | Fig. 4, left and right | Loss contours and efficient frontier in parameter/token space (left); corresponding isoFLOP slices (right). Dashed slice guides tie the views together. | Parametric form given in [Section 3.3](https://arxiv.org/html/2203.15556v1#S3.SS3); exact plotted contours and slices unknown. |
| 8 | Brown et al. (2020), [Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/html/2005.14165v4#S2.F2) | Fig. 2.2, whole figure | Cross-family comparison of pretraining compute; named models and a wide compute range make label placement consequential. | [Table D.1](https://arxiv.org/html/2005.14165v4#A4.T1) reports the figure's compute estimates in FLOPs and petaflop/s-days. |
| 9 | Brown et al. (2020), [GPT-3](https://arxiv.org/html/2005.14165v4#S3.F1) | Fig. 3.1, single panel | Model-family training trajectories and a power-law trend for cross-entropy validation loss versus compute; distinguishes individual curves from the trend. | Unknown; Table D.1 gives totals for a different figure, not training traces. |
| 10 | Biderman et al. (2023), [Pythia](https://arxiv.org/html/2304.01373v2#A7.SS4) | Fig. 10(a-b), standard left and deduplicated right | LAMBADA training trajectories, with a dashed line marking the start of the second epoch on the deduplicated Pile. | The [paper reports a release of full evaluation data](https://arxiv.org/html/2304.01373v2#A7); exact series files not checked. |

## Which cases test distinct layout problems?

### Inferences

- `cases/scaling-chinchilla-projections`: [Fig. 2 center/right](https://arxiv.org/html/2203.15556v1#S3.F2) tests shortening a pair of log-log panels without losing decades, changing the shared compute domain, or conflating parameters and tokens. Both variants use the same nine [Table 3](https://arxiv.org/html/2203.15556v1#S3.T3) rows. The plot area is 74 px shorter per panel (about 33%), and the inter-panel gap drops by 14 px; the slope looks shallower because of the aspect ratio, so retain explicit ticks on both axes.
- `cases/scaling-pythia-epoch`: [Fig. 10(b)](https://arxiv.org/html/2304.01373v2#A7.SS4) tests keeping an epoch marker and three readable curve keys in a single column. Moving the legend from right to top trades some vertical space for a narrower canvas; the 63 px shorter plot offsets the added legend row. The approximation for the epoch boundary comes from [Section 2.4](https://arxiv.org/html/2304.01373v2#S2.SS4); the accuracy curves are synthetic and labeled in both variants.

## What was validated, and what remains open?

All four specs were checked with `bun run packages/cli/src/index.ts lint <path> --rendered --theme paper-clean --width-mm <n> --json`. Both Chinchilla variants (180 mm) and the revised Pythia spec (85 mm) had zero warnings or errors. The Pythia baseline rendered and returned one warning: 7.89 pt minimum text against the 8 pt threshold.

### Gaps

The layout deltas above are spec dimensions, not final placed bounds; the parent benchmark will measure the previews. The Pythia case tests design only and cannot support conclusions about checkpoint accuracy or deduplication.

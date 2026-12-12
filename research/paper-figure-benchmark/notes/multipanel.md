# Jiku paper-figure benchmark: quantitative multipanels

## Candidate figures

### Takeaway

The two selected patterns exercise different layout problems: comparing uncertainty ribbons on aligned axes ([Ovadia et al., Fig. 1](https://arxiv.org/html/1906.02530#S4.F1)) and comparing matrices with a common color scale ([Kornblith et al., Fig. 2](https://arxiv.org/html/1905.00414#S6.F2)). The other candidates cover distribution summaries, confidence diagnostics, projections, and mixed-mark layouts.

### Cited findings

Each row is one numbered figure. Figure numbers and panels were checked against the linked author manuscript captions and accompanying text. Availability refers to numerical inputs for a rebuild, not just whether the published plot is visible.

| # | Checked primary source · figure/panel | Plot and layout opportunity | Numerical availability |
|---|---|---|---|
| 1 | Ovadia et al., *Can You Trust Your Model’s Uncertainty?* (NeurIPS 2019), [Fig. 1(a–f)](https://arxiv.org/html/1906.02530#S4.F1) | (a–b) Accuracy and Brier-score curves under rotation and translation, with shaded standard error across 10 runs; (c–f) confidence, accuracy, and entropy diagnostics. Selected: the two Brier-score views. | Paper advertises released predictions and code; exact MNIST curve/ribbon rows were not verified. Synthetic case. |
| 2 | Ovadia et al., [Fig. 2(a–b)](https://arxiv.org/html/1906.02530#S4.F2) | CIFAR-10 and ImageNet accuracy/ECE by corruption severity and method. Clean-test means sit beside boxes of cross-corruption quartiles with min/max whiskers; distinguish these from run uncertainty. | [Appendix G](https://arxiv.org/html/1906.02530#A7) gives numerical comparisons; a complete set of figure-matched quartiles and extrema was not verified. |
| 3 | Ovadia et al., [Fig. 3(a–f)](https://arxiv.org/html/1906.02530#S4.F3) | 2 × 3 layout: confidence-threshold accuracy at left, retained counts in the middle, and entropy/confidence histograms for CIFAR-trained models on SVHN at right. Consistent method keys matter across these unlike plots. | Paper advertises predictions and code; no checked figure-ready threshold/count or histogram table. |
| 4 | Ovadia et al., [Fig. 5, four plots](https://arxiv.org/html/1906.02530#S4.F5) | First pair: AUC and Brier score versus categorical-feature randomization; second pair: confidence distribution and corresponding accuracy at 75% randomization. | [Appendix G.3](https://arxiv.org/html/1906.02530#A7.SS3) has Criteo tables; the full confidence distributions were not verified as table data. |
| 5 | Kornblith et al., *Similarity of Neural Network Representations Revisited* (ICML 2019), [Fig. 2, index heatmaps](https://arxiv.org/html/1905.00414#S6.F2) | Layer-by-layer similarity across differently initialized CNNs, repeated for competing indexes. Selected: CCA and linear CKA; one common colorbar supports comparison. | [Table 2](https://arxiv.org/html/1905.00414#S6.T2) gives layer-matching accuracy, not the heatmap cells. Synthetic case. |
| 6 | Kornblith et al., [Fig. 3, top/bottom rows](https://arxiv.org/html/1905.00414#S6.F3) | Top: within-network CKA heatmaps for different depths. Bottom: per-layer logistic-probe accuracy for the same networks. Match columns by network while keeping color and accuracy guides distinct. | Paper gives experimental setup and displayed results; no checked matrix or probe-series table. |
| 7 | Kornblith et al., [Fig. 4, left and right panels](https://arxiv.org/html/1905.00414#S6.F4) | ResNet-62 CKA maps for all layers and separate even/post-residual and odd/block-interior subsets. Different matrix dimensions motivate deliberate axis density and cell sizing. | Paper gives the architecture context; no checked cell table. |
| 8 | Müller et al., *When Does Label Smoothing Help?* (NeurIPS 2019), [Fig. 1, four rows and four columns](https://arxiv.org/html/1906.02629#S2.F1) | Scatterplot grid of projected penultimate activations, grouped by architecture/dataset or class choice and split into train/validation with/without smoothing. Axis extent affects how readers compare cluster spread. | [Table 2](https://arxiv.org/html/1906.02629#S2.T2) lists classification accuracies, not projection coordinates. |
| 9 | Müller et al., [Fig. 2, left/right](https://arxiv.org/html/1906.02629#S3.F2) | Two reliability diagrams (ResNet-56/CIFAR-100 and Inception-v4/ImageNet), with confidence vs. accuracy traces and a perfect-calibration diagonal. An equal aspect ratio makes the diagonal comparable. | [Table 3](https://arxiv.org/html/1906.02629#S3.T3) has aggregate ECE and settings, not the bin coordinates. |
| 10 | Hendrycks et al., *AugMix* (ICLR 2020), [Fig. 7, Brier-score and RMS-calibration-error plots](https://arxiv.org/html/1912.02781#S4.F7) | ImageNet-C uncertainty metrics across corruption severities (0 = clean). Align severity ticks across the two metrics and keep their y-scales separate. | [ImageNet-C Table 2](https://arxiv.org/html/1912.02781#S4.T2) is a classification/corruption-error table, not the per-severity uncertainty curves. No matching numeric series verified. |

### Gaps

“Not verified” is not a claim that an artifact does not exist. The source check covered author manuscripts and relevant tables; it did not fetch repositories, predictions, or original figure assets for the benchmark.

## Case construction and layout passes

### Takeaway

Both 180 mm cases use invented inline rows and show **Synthetic data** below the title in both variants. Each `manualEdits: 1` counts the single layout pass after baseline authoring and baseline lint; lint runs and metadata writing are not edit passes.

### Workflow and design decisions

- [multipanel-ovadia-shift](../cases/multipanel-ovadia-shift/case.json): Hand-authored 20 rows (2 panels × 2 methods × 5 shift levels) with mean and explicit lower/upper bounds. A layered facet encodes the mean as a line and the bounds as a ribbon. Revision moves the stacked panels into a single row for side-by-side comparison, gives them left-aligned headings, uses explicit shared tick values, and places the common legend below. Data, domains, and interval meanings are identical in both specs.
- [multipanel-kornblith-similarity](../cases/multipanel-kornblith-similarity/case.json): Hand-authored 8 matrix rows, folded to 32 cells. The baseline has wide rectangular panels, rotated x ticks, and duplicate guides with the same fixed domain. Revision uses square cells, horizontal ticks, aligned headers, and one bottom colorbar. Cell values, order, and the fixed 0–1 viridis mapping are identical in both specs.

### Gaps

- [Ovadia Fig. 1](https://arxiv.org/html/1906.02530#S4.F1): This is a Brier-only analogue of (a–b), omitting accuracy and (c–f). Normalized shift replaces physical rotation/translation units; equal x positions do not imply equal physical shifts. The ±1 SE bounds are invented, with no seed-level draws or inference behind them.
- [Kornblith Fig. 2](https://arxiv.org/html/1905.00414#S6.F2): The toy matrices cover four layers and two indexes; no model activations, network averages, or original scores are reproduced.

## Rendered lint and handoff

### Takeaway

Both revised specs reported zero warnings and zero errors with Jiku’s rendered paper lint at 180 mm. Run from the repository root (the checkout CLI is used directly):

```sh
for d in research/paper-figure-benchmark/cases/multipanel-*; do
  for version in baseline revised; do
    bun run packages/cli/src/index.ts lint "$d/$version.vl.json" \
      --rendered --theme paper-clean --width-mm 180 --json
  done
done
```

### Findings

- Shift baseline: 0 errors, 1 warning (`rendered-text-too-small`, 6.40 pt panel header). Revised: 0 errors, 0 warnings.
- Similarity baseline: 0 errors, 5 warnings (two `rendered-axis-label-rotation`, two `rendered-legend-large`, one `rendered-text-too-small` at 6.62 pt). Revised: 0 errors, 0 warnings.

### Gaps

Rendered lint ran in memory. The parent owns exported renders, final placement measurements, and visual review. In that review, check that the translucent ribbons stay distinct where they overlap and that the bottom colorbar reads as a key for both matrices.

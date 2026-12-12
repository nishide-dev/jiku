# ICML 2025 figure survey — bisht25a, deng25a, gupta25d, kenyon-dean25a

## 1. What is in the numbered main-text figure inventory?

### Takeaway

**16 of 19 numbered main-text figures qualify**, across all four assigned ICML papers (4 of the 20 papers in the fixed survey sample; no estimate for the unreviewed papers). The other three are two conceptual diagrams and one microscopy image montage.

### Cited Findings

Caption inventory from `pdftotext -layout`, checked against the references/appendix boundaries; all 19 main-text figures visually inspected on `pdftoppm` renders of the PMLR PDFs. Pages are 1-based PDF pages, not proceedings pagination. The feature column is positive-only; `None` means none of the seven tracked features was observed. Data-check codes are expanded in section 2.

| Paper ID | Printed figure | PDF page / source | Plot type(s), or exclusion | Positive features and coding notes | Data status |
| --- | --- | --- | --- | --- | --- |
| `bisht25a` | 1 | [2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=2) | Exclude: ENSUR workflow with example recommendation grids and item thumbnails | — | N/A |
| `bisht25a` | 2 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) | Line + markers; three panels, AmazonOffice/interactions, average set size vs. α at fixed δ | Repeated five-model legends | B2 |
| `bisht25a` | 3 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) | Line + markers; three panels, Book-Crossing/age, average set size vs. δ at fixed α | Repeated five-model legends | B3 |
| `bisht25a` | 4 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) | Line + markers; three panels, MovieLens/gender, average set size vs. η at fixed δ̂ | Repeated five-model legends; substantially different y domains across panels | B4 |
| `bisht25a` | 5 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) | Line + markers; three panels, Last.fm/region, average set size vs. δ̂ at fixed η | Repeated five-model legends | B5 |
| `deng25a` | 1 | [1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=1) | Exclude: pointwise vs. distribution-wise intervention schematic; tick labels on schematic number lines, but the bell shape has no quantitative density scale or specified plotted parameters | — | N/A |
| `deng25a` | 2 | [6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6) | Line + markers; four panels, accuracy vs. layer index | Four panel-local legends repeat the base/D-variant color convention, but key entries differ (MLP, SwiGLU, RED, ReFT and their D-variants); not a shared key or an identical repeated key | D2 |
| `deng25a` | 3 | [6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6) | Line + markers; accuracy vs. ε scaling factor | None; shaded vertical region marks instability, and the Gaussian callout annotates a point | D3 |
| `deng25a` | 4 | [6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6) | Filled probability-density curves in three panels, with μ, σ and accuracy in panel titles/labels | None; the area fills are under density curves, not uncertainty bands | D4 |
| `deng25a` | 5 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=8) | Grouped box plots + overlaid lines with markers; accuracy by displayed rank setting | Uncertainty/spread (box and whiskers); rank labels conflict with text, see gaps | D5 |
| `deng25a` | 6 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=8) | Grouped box plots + overlaid lines with markers; accuracy by Delete-N setting | Uncertainty/spread (box and whiskers); evenly spaced experiment settings, not a log axis. Same key as Figure 5, but a separate numbered figure | D6 |
| `gupta25d` | 1 | [2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=2) | Line (five quantitatively scaled reward-function curves) plus a formula diagram | None; α titles identify panel settings, not direct series labels. α = 0 uses a log reward on linear axes | G1 |
| `gupta25d` | 2 | [7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=7) | Line + markers; preferred, dispreferred, and margin statistics vs. epoch | Shared legends (statistic/color and α/mark-style keys both apply to all three panels); uncertainty/spread shown by separate min/max whisker-statistic lines after outlier removal, not a CI or filled band | G2 |
| `gupta25d` | 3 | [9](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=9) | Line + markers (left/middle) and overlapping filled reward-density curves (right) | Dual y axes on left: blue AE2 length-controlled win rate, red response length. Methods in right panel use a legend; density fills are not uncertainty | G3 |
| `kenyon-dean25a` | 1 | [1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=1) | Vertical bars (two stacked, scaled metrics in B); A is a schematic, so its sketches do not add plot types | None; strategy checkmarks below B annotate model settings | K1 |
| `kenyon-dean25a` | 2 | [2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=2) | Exclude: microscopy image montage, no numeric plot | — | N/A |
| `kenyon-dean25a` | 3 | [4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=4) | Line + markers; 2×2 grid of balanced accuracy vs. normalized block position | Shared legends: one per column, printed in its bottom panel and applying to both rows; different y domains do not make dual axes | K3 |
| `kenyon-dean25a` | 4 | [5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=5) | Scatter with dashed regression fits; 2×2 grid | Shared legend for model/block symbols and fit; correlation coefficients annotate panels, not series | K4 |
| `kenyon-dean25a` | 5 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8) | Line + markers and error bars; average precision vs. concentration setting | Uncertainty (error bars across 100 runs). Equally spaced concentration categories including `max`; not a log axis | K5 |

Appendix-only inventory excluded by scope: `bisht25a` Figs. 6–8 (p. 16), 9–12 (p. 17), 13–16 (p. 18), 17 (p. 19) — [PDF](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=16); `deng25a` no numbered appendix figure captions — [Appendix A](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=16); `gupta25d` Figs. 4 (p. 17), 5 (p. 19), 6 (p. 20), 7–9 (p. 21), 10–12 (p. 22), 13–16 (pp. 23–26 respectively) — [Appendix A](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=13); `kenyon-dean25a` Figs. 6 (p. 14), 7 (p. 15), 8 (p. 18) — [Appendix A](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=13).

### Inferences

- ICML slice, qualifying / main-text inventory: `bisht25a` 4/5, `deng25a` 5/6, `gupta25d` 3/3, `kenyon-dean25a` 4/5. Plot counts from the cited rows (nonexclusive): line 13, filled density 2, box 2, bar 1, scatter 1. A fitted line within a scatterplot is recorded as an overlay; density curves are counted as density, not as generic line plots.
- Feature counts from the cited rows: direct series labels 0/16; shared legends 3/16; identical repeated legends 4/16 (5/16 if also counting `deng25a` Fig. 2's repeated semantic mapping with different labels); uncertainty/spread 4/16; insets 0/16; log axes 0/16; dual axes 1/16. The uncertainty count includes descriptive spread (box/whiskers and separate whisker-statistic lines); conventional error bars alone appear in 1/16. No feature-specific denominator reduction was needed.

### Gaps

- `deng25a` Fig. 5: the x-axis reads `rank` with ticks `1, 3, 5, 7, 10`, whereas §7.3 gives ranks `8, 16, 32, 64, 128`; the mapping is **unknown**. In Figs. 5–6 the summary statistic followed by the connecting line and precise whisker convention are not specified in the captions. These gaps do not prevent coding the visible boxes, whiskers and lines — [PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=8).

## 2. Which figures can be rebuilt from published values?

### Takeaway

No complete empirical figure was verified against a licensed open values file or a matching full table. There are useful partial table matches and two figures whose curve shapes can be recreated analytically to the limits of their printed specifications.

### Cited Findings

`Synthetic stand-in` means suitable for dogfooding after the stated checks, not a claim that an undiscovered release cannot exist. Partial table matches below apply only to the named series/coordinates and to published precision.

| Code(s) | Availability and evidence |
| --- | --- |
| B2–B5 | **Synthetic stand-in for full figures after checks.** [§6.2 and Tables 1–2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=6) and [appendix Tables 3–7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=14) provide fixed-setting model/fairness or timing comparisons, not the plotted sweep grids. B2: Table 1 covers AmazonOffice/interactions; B3–B5: Tables 3–5 cover the other three datasets, but none tabulates the full figure series. The [ENSUR repository](https://github.com/kalpiree/ENSUR) lists ratings inputs and code; [its plotting script](https://raw.githubusercontent.com/kalpiree/ENSUR/main/plots_.py) expects generated XLSX inputs in `results_data/`, absent from the inspected default-branch tree. No matching values artifact or data license verified. |
| D2–D3 | **Synthetic stand-in after checks.** [Tables 1–4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=7) compare tasks/models, replacement strategies and test-time temperature; they do not give the layer-index or training-noise sweep series. The [D-Intervention code/README](https://github.com/chili-lab/D-Intervention) and inspected default-branch file tree did not identify a matching point-level release. |
| D4 | **Analytic approximation from printed parameters.** The three panel headings give rounded μ and σ, and the subcaptions give accuracy at each λ. These support recreating the displayed Gaussian shapes and annotations to printed precision; exact curve samples or latent data are **unverified** — [Fig. 4 / §6.2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6). |
| D5–D6 | **Synthetic stand-in after checks.** [Tables 3–4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=8) have benchmark summaries, not per-rank or per-deletion box statistics or observations. No matching result file identified in the inspected [D-Intervention repository](https://github.com/chili-lab/D-Intervention); D5 also has the rank-label discrepancy above. |
| G1 | **Analytic stand-in, not empirical data.** The [figure](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=2) gives the reward family, α settings and explicit α = 0 log case. Exact source samples and the plot's fixed normalization settings are **unverified**. |
| G2 | **Unverified.** [Tables 1–2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=7) and [Appendix Table 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=19) report evaluation results, not per-epoch Mistral min/median/max likelihood and margin. [PMLR](https://proceedings.mlr.press/v267/gupta25d.html) links PDF and [OpenReview](https://openreview.net/forum?id=LmdZ0pSWtG); browser verification blocked checking the latter for artifacts. |
| G3 | **Unverified.** [Appendix Tables 3 and 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=18) supply best hyperparameters and best-run LC/length summaries, not matching γ/α sweeps or the SFT/SimPO/AlphaPO reward-density samples. External artifacts were not verified (same limit as G2). |
| K1 | **Partial table match; full figure needs a stand-in.** Panel B's upper replicate-consistency bars correspond visually to the [Table 1 KS column](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=6) for MAE-L/8 RPI-93M full and trimmed, MAE-L/8 PP-16M trimmed, and MAE-G/8 PP-16M trimmed. Table 1's recall is aggregated across databases; it does not give B's lower whole-genome StringDB-only bars. Table 2's StringDB column is for another dataset (JUMP-CP). |
| K3 | **Synthetic stand-in after checks.** [§4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=4) reports selected accuracy values and Table 1 gives selected blocks, not all blockwise curves for RxRx1 and Anax. The [linked MAE repository](https://github.com/recursionpharma/maes_microscopy) and its inspected default-branch tree show code and sample images, not a matching series file. |
| K4 | **Partial table match; full figure needs a stand-in.** [Table 1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=6) supplies lower-row y coordinates (KS by model/block, at printed precision); it lacks upper-row StringDB-only recall and both columns' linear-probe x coordinates. [Fig. 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=4) plots probe results, not an exact coordinate table. No matching full series found in the [linked repository](https://github.com/recursionpharma/maes_microscopy). |
| K5 | **Partial table match; full figure needs a stand-in.** [§6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=7) explicitly identifies [Table 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8) as giving the `max` column. Match mean ± SD at published precision for the L/8 and G/8 full/trimmed series, CellProfiler, and the random baseline (dotted `Baseline`, distinct from `Random embeddings`). Table 3 does not supply the other eight concentration settings and includes a DINO row not labeled in Fig. 5. The [public benchmark dataset](https://huggingface.co/datasets/recursionpharma/rxrx3-core) is an input, not a verified release of the plotted outputs. |

### Inferences

- A table with the same metric and models is insufficient unless its settings and aggregation also match. K4 and K5 illustrate two different partial matches: one coordinate of several scatter panels vs. one setting in a multi-series line plot — [Fig. 4 and caption](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=5), [Fig. 5 / Table 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8).

### Gaps

- No exact-values artifact/license pair was established. Code, model weights and benchmark inputs were not run to reproduce experiments. The open-artifact check for `gupta25d` remains unverified; see G2–G3.

## 3. Which figure is a good dogfood candidate?

### Takeaway

Start with **`bisht25a` Fig. 2** for a repeated-to-shared legend comparison. Use **`gupta25d` Fig. 3** as a targeted dual-axis diagnostic case.

### Cited Findings

- [Bisht Fig. 2, p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8) uses the same five colored series and nine α settings across three panels, with the same legend entries positioned separately in each panel. In [Bisht Fig. 4, same page](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8), y domains differ substantially across panels.
- [Gupta Fig. 3, p. 9](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=9) combines two differently scaled y axes in the left panel with a single-axis sweep and overlapping reward densities in neighboring panels.
- [Kenyon-Dean Fig. 5, p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8) combines several series and error bars at ordered settings, including a terminal `max` category.

### Inferences

- **Recipe and diagnostic:** For Bisht Fig. 2, use synthetic five-series data and compare repeated legends with a single shared legend. Check series identity, color and legend scope before consolidating; use Deng Fig. 2 as a counterexample where a blind merge would lose method names — [Deng Fig. 2, p. 6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6).
- **Dual-axis diagnostic:** Use synthetic data for Gupta Fig. 3 to test whether a check flags two y scales on the same panel and preserves which metric belongs to each. **Second recipe candidate:** Kenyon-Dean Fig. 5 with ordered concentration settings and line-plus-error-bar layers; use synthetic data for a full-panel fixture or separately rebuild the matched `max` subset from Table 3.

### Gaps

- These are candidates from four papers, not survey-wide priorities. Their rank still depends on the remaining papers and a check of existing tooling coverage under the [survey plan](../../research/58-figure-survey/README.md).

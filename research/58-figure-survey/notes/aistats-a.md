# AISTATS 2025 figure survey — batch A (PMLR 258)

## Which main-text figures qualify, and which features are visible?

### Takeaway

19 of 23 numbered main-text figures qualify across the five assigned papers (5/5 papers in this batch; 5/20 of the full survey covered here). Uncertainty and repeated legends are the most frequent coded features in this batch. These are batch counts, not venue-wide estimates.

### Cited Findings

Inventoried captions with `pdftotext -layout` over the full proceedings PDFs and visually checked the main-text figures on `pdftoppm` renders. Page numbers are 1-based PDF indices. Each row lists positive features only; `—` means none of the tracked features observed. Data codes refer to the checks below; `U` = exact availability unverified, `S` = use a synthetic stand-in on the evidence checked (not a claim that no other release exists).

| Paper | Fig. | PDF page/source | Plot types or exclusion | Positive features / unknowns | Data |
|---|---:|---|---|---|---|
| fu25a | 1 | [1](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=1) | Exclude: unscaled peaked/flat sampling illustration | — | — |
| fu25a | 2 | [3](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=3) | Exclude: unscaled prospect-theory value-function sketch | — | — |
| fu25a | 3 | [6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=6) | Categorical dot plot: reading-comprehension accuracy | Repeated method legends | U (F) |
| fu25a | 4 | [6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=6) | Categorical dot plot: commonsense accuracy | Repeated method legends | U (F) |
| fu25a | 5 | [6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=6) | Categorical dot plot: math accuracy | Repeated method legends | U (F) |
| fu25a | 6 | [7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=7) | Line + markers: WMT17 grid search; left top-k positions equally spaced by setting | Repeated metric legends; dual y axes in each panel (Rouge-L/Meteor vs Self-BLEU4) | U (F) |
| tokmak25a | 1 | [2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=2) | Line + sample points + horizontal set segments: six safe-BO toy panels | Uncertainty (gray confidence bands) | U (T) |
| tokmak25a | 2 | [5](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=5) | Line ensemble + sample points: random RKHS functions | Shared legend in right panel; individual ensemble curves are not an interval/band | U (T) |
| tokmak25a | 3 | [6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=6) | Exclude: unscaled nested local-cube schematic | — | — |
| tokmak25a | 4 | [7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=7) | Line: RKHS norm ratio vs iteration | Uncertainty (±1 SD band) | U (T) |
| tokmak25a | 5 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=9) | Line + sample points: toy optimizer comparison | Shared legend in left panel | U (T) |
| tokmak25a | 6 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=9) | Line with step-like reward trajectories and violation crosses: six RL benchmarks | Shared legend in upper-left panel | S (T) |
| tokmak25a | 7 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=9) | Scatter: controller parameter pairs, color-encoded reward | Reward colorbar (not a second positional axis); colorbar scaling unknown (only Low/High labeled) | S (T) |
| chen25c | 1 | [6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=6) | Line + markers: estimation error vs downsampling rate α | — | U (C) |
| chen25c | 2 | [8](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=8) | Line + markers: MSE and efficiency cost | Panel legends differ; dashed estimator curves are identified in the key, not as uncertainty | U (C) |
| chen25c | 3 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=9) | Line: MSE and squared-error differences, four panel pairs | Repeated legends within each panel role; uncertainty (dashed vertical 95% CIs) | U (C) |
| chen25c | 4 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=9) | Line + markers: test log loss on five datasets | Repeated legends; uncertainty (shaded 95% CIs with dashed limits); linear y axis shows log loss | U (C) |
| roques25a | 1 | [2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=2) | Time-series lines in a mixed conceptual figure: caption identifies left traces as two individuals’ foot-kinematic signals and right traces as reconstructions | Direct labels (①/② beside signal rows; transformation annotations by the center waveforms); no numeric tick scale, log scaling unknown | U (P) |
| roques25a | 2 | [5](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=5) | Exclude: unscaled illustration of time-warped functions from Eqs. 4–5; no measured data identified | — | — |
| roques25a | 3 | [7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=7) | Line + markers: DTW distance vs number of signals | 95% CI bands; log₂ x scale for raw signal counts (equal spacing for powers of two) | S (P) |
| roques25a | 4 | [7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=7) | Line + markers: reconstruction error vs impulse noise | Uncertainty (error bars and shading; caption specifies two SD for the bars) | S (P) |
| roques25a | 5 | [9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=9) | Line + filled area: gait waveforms and separate lower relative-difference strips | Two-SD waveform bands; lower strips are aligned subplots, not insets or dual axes | S (P) |
| roy25b | 1 | [8](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roy25b/roy25b.pdf#page=8) | Line: regret vs time and scaled regret vs log(d), with fits | Uncertainty (95% CI bands, §6); different panel keys; right x is linear on the transformed variable log(d) | U (R) |

Scope exclusions: [fu25a supplement Figs. 1–3 (numbering restarts, p. 13)](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=13); [tokmak25a appendix Figs. 8–16 (pp. 15–30)](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=15); [chen25c supplement Figs. 5–7 (pp. 14–15)](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=14); [roques25a appendix Figs. 6–16 (pp. 20–28)](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=20); [roy25b appendix Figs. 2–3 (pp. 28–29)](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roy25b/roy25b.pdf#page=28). Tables are out of the figure count.

### Inferences

- AISTATS batch qualifying counts by paper: **4 / 6 / 4 / 4 / 1**, respectively, from the cited inventory. Feature counts (once per figure): **8/19** uncertainty, **6/19** repeated legend, **3/19** shared legend, **1/19** direct labels, **1/19** dual axes, **0/19** insets, **1/18** positional log scale (1 unknown). The qualitative reward colorbar in tokmak25a Fig. 7 is not part of the positional-axis denominator.

### Gaps

- roques25a Fig. 1 has no numeric ticks. Counted because the caption identifies numeric signal traces; if the survey instead requires a visible numerical scale even for real-data traces, exclude this figure and remove its direct-label observation and positional-log unknown. See [PDF p. 2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=2).

## Which figures are suitable for dogfooding, and what data can be used?

### Takeaway

Start with labeled synthetic data for a shared-vs-repeated legend recipe and an uncertainty recipe. The strongest source leads are partial: Tokmak has MIT-licensed toy plot artifacts and Roy has a reconstruction notebook and some arrays, but neither establishes a complete exact-data match for a numbered main-text figure.

### Cited Findings

- **F — fu25a Figs. 3–6 (U).** No matching table identified in the [PDF](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf). Main Table 3 is translation, supplement Tables 1–2 are Opus-100 (not Figs. 3–5), and main Table 4 reports diversity by sampling strategy rather than Fig. 6’s per-setting WMT17 sweep. The [PMLR entry](https://proceedings.mlr.press/v258/fu25a.html) links the PDF and OpenReview; external exact results unverified.
- **T — tokmak25a Figs. 1, 2, 4–7.** The [MIT repo](https://github.com/tokmaka1/AISTATS_2025/blob/main/LICENSE) has [toy experiment artifacts](https://github.com/tokmaka1/AISTATS_2025/tree/main/1D_toy_experiments), including embedded numeric plot tables in [a PGFPlots file](https://github.com/tokmaka1/AISTATS_2025/blob/main/1D_toy_experiments/Under/PACSBO_end.tex). These are candidates for toy-panel values, but full Fig. 1/5 coverage and exact correspondence are **U**. Fig. 2’s random draws and Fig. 4’s output are **U**; the [norm investigation script](https://github.com/tokmaka1/AISTATS_2025/blob/main/RKHS_norm_investigation.py) is a code lead, not verified fixed values. No corresponding RL traces or hardware result points found in the linked [repo](https://github.com/tokmaka1/AISTATS_2025) or a published table: **S** for Figs. 6–7.
- **C — chen25c Figs. 1–4 (U).** [Table 1](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=8) describes the input UCI datasets, not fitted estimates, costs, losses or CI endpoints. The [replication repo cited in the supplement](https://github.com/Yan-Chen-Stats-ORer/Downsampling-GLM/tree/main) returned 404 when checked; its contents and any exact results remain unverified.
- **P — roques25a Figs. 1, 3–5.** The [PerCDL repo](https://github.com/axelroques/PerCDL) provides implementation/toy-generation code; no matching saved values located for Figs. 3–5 (**S**). The [gait-data link](https://github.com/deepcharles/gait-data) in [appendix C](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=22) is an input-data lead, not a source of fitted curves or proof of Fig. 1’s subject selection (**U**). Main Table 1 and appendix Tables 2–4 report segmentation or aggregate distances, not signal-count/noise curves, gait waveforms or their intervals ([PDF](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf)).
- **R — roy25b Fig. 1 (U).** The [notebook](https://github.com/sunritc/FLIPHAT/blob/main/simulation_results.ipynb) has a “Reconstructing the plot in main text” cell. The dimension input it loads, [`result_AR1e-1-s5-T40000-K3-effect_d.npy`](https://github.com/sunritc/FLIPHAT/blob/main/simulations/result_AR1e-1-s5-T40000-K3-effect_d.npy), is listed, but the time-series `.npy` named by the notebook is absent from the public tree. The [repo note](https://github.com/sunritc/FLIPHAT/blob/main/simulations/note.txt) says some results were too large to upload. The notebook cell also differs from the published plot in time horizon/replicate details (e.g. fixed `sqrt(50)` on the right vs. §6’s 60 repetitions); no explicit license seen. [Table 1](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roy25b/roy25b.pdf#page=4) is a prior-work comparison, not simulation values.

### Inferences

- **Recipe candidates:** (1) A multipanel legend recipe contrasting one in-panel key for the whole grid ([tokmak25a Fig. 6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/tokmak25a/tokmak25a.pdf#page=9)) with deliberate repeated keys on categorical dot panels ([fu25a Fig. 3](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=6)). (2) A line + interval recipe supporting both vertical limits and ribbons, with explicit interval semantics ([chen25c Figs. 3–4](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=9); [roques25a Fig. 4](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=7)).
- **Diagnostic candidates:** (1) Flag identical per-panel legend keys as candidates for consolidation, without flagging complementary keys such as [chen25c Fig. 2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=8). (2) Check that dual-axis series are visibly linked to the correct axis and unit; test with a synthetic version of [fu25a Fig. 6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=7). For scale regression, contrast [roques25a Fig. 3](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=7) with [roy25b Fig. 1 right](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roy25b/roy25b.pdf#page=8) so a linear axis over logged data is not misclassified. Prioritize after pooling batches and checking existing tooling; the [style guide](../../../skills/jiku/references/paper-style-guide.md) already documents a log-scale candidate lint, and the [spec](../../../docs/jiku-ml-conference-figures-spec.md) already contemplates shared legends.

### Gaps

- No complete exact-open or table-reconstructable main-text figure verified in this batch. No simulations were rerun or plot values digitized. Verify figure/panel correspondence and reuse terms before substituting any source artifacts for synthetic fixtures.

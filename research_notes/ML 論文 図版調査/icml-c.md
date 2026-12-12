# ICML 2025 figure survey — batch C (PMLR 267)

Inventory from `pdftotext -layout`, checked visually on the figure pages rendered with `pdftoppm`. Page numbers are 1-based PDF pages. Per the [survey rules](../../research/58-figure-survey/README.md), each numbered figure counts at most once per type or feature. The feature column lists positives only; “None” means none of the seven survey features was observed. No feature readings were `unknown` in this batch. Numeric value labels, category ticks, and labels of individual extrema are not direct series labels.

**Batch subtotal (ICML only):** 13 main-text captions, 8 qualifying figures, 5 exclusions. All 3 assigned papers have a qualifying figure (3 contributions to the 20-paper sample; no full-sample estimate). Among the 8: line plots 6, bar charts 4, timing/range-segment plots 1. Feature counts: direct series labels 1/8, shared legends 4/8, repeated legends 2/8, uncertainty 3/8, insets 1/8, log scales 1/8, dual axes 0/8. Sources: [Wang PDF](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf), [Yang PDF](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf), [Zhong PDF](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf).

## `wang25ak` — Towards Understanding Fine-Tuning Mechanisms of LLMs via Circuit Analysis

### Takeaway

Two of three main-text figures qualify. Both repeat a task legend across adjacent line panels. [PMLR](https://proceedings.mlr.press/v267/wang25ak.html) · [Figs. 2–3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=5)

### Cited Findings

| Paper | Figure | PDF page / source | Plot type or exclusion | Positive features | Data status |
| --- | --- | --- | --- | --- | --- |
| `wang25ak` | 1 | [4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=4) | Exclude: fine-tuning workflow with circuit thumbnails and an unscaled trend icon | — | — |
| `wang25ak` | 2 | [5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=5) | Three line-with-marker panels: model accuracy, circuit faithfulness, robustness | **Repeated legends:** same five-task key in left and middle; right key is a distinct model comparison | `unverified`: [Table 1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=8) reports endpoint/configuration accuracies (including a different Add/Sub range), not the checkpoint, faithfulness, or perturbation series. [Author repo](https://github.com/Xu0615/FinetuneCircuits) documents the workflow and a robustness notebook; no full figure-matched series or data license verified. |
| `wang25ak` | 3 | [6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=6) | Line plots with markers for node/edge changes; grouped horizontal bars for change rates; companion circuit topology drawing at left (no calibrated scale) | **Repeated legends:** Add/Sub, Sequence, LCM in each upper-right panel, with distinct line styles for nodes and edges. Boxes around Add/Sub legend entries are callouts, not insets. | `unverified`: same task/rate labels in appendix [Table 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=20), but the values do not match the bars (e.g. Table 5 gives Add/Sub(100) edge rate 69.5%, while the bar is about 15%). [Author repo tree](https://api.github.com/repos/Xu0615/FinetuneCircuits/git/trees/fdaeeaac63d555aa4bfcae1d4d0cf25e30b8c70f?recursive=1) has circuit analysis notebooks and some graph JSONs; no match to the full figure or license verified. |

Scope exclusion: Figs. 4–17 are appendix-only, beginning on [PDF p. 13](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=13). Tables are not counted.

### Inferences

- **Dogfood candidate: Fig. 2.** Use synthetic checkpoint/perturbation series to test whether a diagnostic spots the redundant five-task legends without flagging the distinct robustness legend. [Fig. 2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=5)

### Gaps

- No exact open, licensed results file or full matching table was verified for either qualifying figure. The [repository README](https://raw.githubusercontent.com/Xu0615/FinetuneCircuits/fdaeeaac63d555aa4bfcae1d4d0cf25e30b8c70f/README.md) describes generating the metrics; notebook outputs were not exhaustively matched to the plots.

## `yang25o` — Hgformer: Hyperbolic Graph Transformer for Collaborative Filtering

### Takeaway

One of five main-text figures qualifies: a four-panel ablation bar chart with one common key and printed values on the bars. [PMLR](https://proceedings.mlr.press/v267/yang25o.html) · [Fig. 4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=8)

### Cited Findings

| Paper | Figure | PDF page / source | Plot type or exclusion | Positive features | Data status |
| --- | --- | --- | --- | --- | --- |
| `yang25o` | 1 | [1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=1) | Exclude: conceptual user–item graph and distance-distortion sketch | — | — |
| `yang25o` | 2 | [4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=4) | Exclude: architecture and unscaled hyperbolic geometry/cross-attention diagrams | — | — |
| `yang25o` | 3 | [5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=5) | Exclude: symbolic matrix factorization and computation-order schematic; colored cells are not a numeric heatmap | — | — |
| `yang25o` | 4 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=8) | Grouped vertical bars: Recall and NDCG at 10 and 20, across six datasets | **Shared legend:** one five-method key below all four panels. Bar-top values label magnitudes, not series. | **Partly table-reconstructable:** [Table 1, p. 7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=7) has the Hgformer and HGCF series at printed precision (spot-checked against the bars); it lacks w/o Transformer, w/o LHGCN, and HGCF+Transformer. All five series have printed bar labels usable at displayed precision. Exact underlying values and a data license are `unverified`; the [repo tree](https://api.github.com/repos/EnkiXin/Hgformer/git/trees/3dcd40e9d6af93e82ce8269c180943b5fe4ac30f?recursive=1) has ablation configs and analysis files but no verified Fig. 4 values file. |
| `yang25o` | 5 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=8) | Exclude: case-study infographic; IDs, degrees, hops and ranks are printed in a table-like layout, not plotted against a scale | — | — |

Scope exclusion: appendix Figs. 6–7 on [PDF pp. 19–20](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=19). Tables are not counted.

### Inferences

- **Dogfood candidate: Fig. 4.** Use the two Table 1 series or synthetic five-series values to test one legend across a 2×2 grid and check crowding of bar-top text. [Fig. 4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=8)

### Gaps

- Figure-label precision is not full result precision. The [repository MIT notice](https://raw.githubusercontent.com/EnkiXin/Hgformer/3dcd40e9d6af93e82ce8269c180943b5fe4ac30f/LICENSE) covers software and documentation; no separate license for the plotted values was verified.

## `zhong25f` — Reinforcement Learning Control of a Physical Robot Device for Assisted Human Walking without a Simulator

### Takeaway

All five main-text figures qualify, including Fig. 1 because panel (c) is quantitatively scaled. This paper accounts for all three uncertainty positives in the batch and the only observed log axes and insets. [PMLR](https://proceedings.mlr.press/v267/zhong25f.html) · [PDF](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf)

### Cited Findings

| Paper | Figure | PDF page / source | Plot type or exclusion | Positive features | Data status |
| --- | --- | --- | --- | --- | --- |
| `zhong25f` | 1 | [3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=3) | Knee-angle line versus gait-cycle percentage (c); setup photos/workflows in (a–b) do not qualify on their own | None. A–D identify individual extrema/phases, not series. | `unverified`: [repo README and CSV listings](https://github.com/JennieSi-Lab-RLOC/ICML2025-AIP/tree/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881) document offline gait inputs, not a confirmed match to the continuous plotted profile. |
| `zhong25f` | 2 | [7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7) | Cost learning curves (left); four categorical action-divergence bar panels (right) | **Uncertainty:** shaded 95% confidence ranges across five seeds on the cost curves. **Log scales:** divergence bar y axes use log spacing on original positive values (e.g. decade ticks in the d_A panel), not linear axes of logged values. | **Partly table-reconstructable:** Table 2 on the same page reports Sensor, Direct and RIIV across t_A, d_A, t_C, d_C. Use at table precision; some entries are more rounded than the bar labels. Table 2 does not give per-episode cost curves or their bands. The [repo README](https://raw.githubusercontent.com/JennieSi-Lab-RLOC/ICML2025-AIP/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881/README.md) documents input data; exact curve and band values are `unverified`. |
| `zhong25f` | 3 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=8) | Three line panels by gait cycle; EMG panel also has horizontal baseline references | **Shared legend:** participant key printed only in first panel applies to all three. **Uncertainty:** 95% confidence bands from three online trials. | **Synthetic stand-in needed for full curves after check.** [Table 1, p. 7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7) gives participant summaries at the beginning/end and baseline EMG, not gait-by-gait means or confidence bounds. No corresponding output logged in the checked [repo tree](https://api.github.com/repos/JennieSi-Lab-RLOC/ICML2025-AIP/git/trees/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881?recursive=1). |
| `zhong25f` | 4 | [8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=8) | Horizontal timing/range segments on a seconds axis, with grouped vertical difference bars, one composite per participant | **Direct labels:** colored t/d variable names are attached to their timing marks/segments. **Shared legend:** before/after key above the five panels. **Insets:** each timing panel contains a nested bar chart with its own scale; these are not dual axes. | **Synthetic stand-in needed after check.** [Table 1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7) has performance metrics, not the plotted timing/duration differences. Appendix Figs. 8–9 are related plots ([pp. 25–26](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=25)), not value tables; [repo tree](https://api.github.com/repos/JennieSi-Lab-RLOC/ICML2025-AIP/git/trees/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881?recursive=1) did not expose before/after output series. |
| `zhong25f` | 5 | [9](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=9) | Seven line panels over gait count, comparing three objective formulations; some panels have dashed baseline references | **Shared legend:** one condition key across both rows. **Uncertainty:** shaded 95% confidence ranges from three trials. | **Synthetic stand-in needed after check.** [Table 1](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7) summarizes AIP performance, not the ablation trajectories; the checked [repo tree](https://api.github.com/repos/JennieSi-Lab-RLOC/ICML2025-AIP/git/trees/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881?recursive=1) did not expose ablation logs or plotted confidence bounds. |

Scope exclusion: appendix Figs. 6–10 on [PDF p. 16](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=16) and [pp. 25–27](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=25). Tables are not counted.

### Inferences

- **Primary dogfood candidate: Fig. 5.** Use synthetic trajectories with overlapping bands and a shared key spanning the 3+4 layout; check legend scope, band/line color consistency, and legibility of dashed references. **Secondary: Fig. 2** for a log-axis diagnostic, using the Table 2 bar series at published precision and synthetic learning curves. [Fig. 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=9) · [Fig. 2 and Table 2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7)

### Gaps

- The [checked repository snapshot](https://github.com/JennieSi-Lab-RLOC/ICML2025-AIP/tree/6ed84ee1fdaf289d509ef84697aa2a04e8f7e881) shows offline input CSVs and training code, without a visible license file. No figure-matched open, licensed outputs were verified. “Synthetic stand-in needed” refers to dogfooding with the checked sources, not a claim that the underlying data were never released.

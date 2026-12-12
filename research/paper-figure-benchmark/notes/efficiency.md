# Inference efficiency and trade-off plots

## Which paper figures are useful benchmark candidates?

### Takeaway

The shortlist spans kernel runtime, serving latency under load, and accuracy versus model cost. Keep measured latency distinct from compute and parameter proxies, and distinguish forward-only kernels from end-to-end inference.

### Cited Findings

Figure numbers follow the linked arXiv versions. Availability below refers to numeric coordinates in the paper, not to the availability of the figure artwork or any external repository.

| # | Checked primary paper | Figure / panel | Plot and design | Numeric availability |
|---|---|---|---|---|
| 1 | [Dao et al., FlashAttention (NeurIPS 2022)](https://arxiv.org/html/2205.14135v2#S4.F3) | Fig. 3, left and right | Paired sequence-length sweeps: forward + backward runtime at left, memory usage at right; compare exact, sparse, and approximate methods. | [Table 11](https://arxiv.org/html/2205.14135v2#A5.T11) for the left panel; [Table 21](https://arxiv.org/html/2205.14135v2#A5.T21) for the right. Tables include additional methods and missing cells. **Left subset implemented.** |
| 2 | [Dao, FlashAttention-2 (ICLR 2024)](https://arxiv.org/html/2307.08691v1#S4.F5) | Fig. 5(c) | Causal head-dimension-64 panel from the A100 forward-kernel throughput sweep; compare implementations as sequence length changes. | Curves and experiment settings in §4.1; no matching per-point table identified. Table 1 is end-to-end training throughput. |
| 3 | [Shah et al., FlashAttention-3 (NeurIPS 2024)](https://arxiv.org/html/2407.08608v2#S4.F5) | Fig. 5(d) | H100 FP16/BF16 attention forward throughput by sequence length, with causal masking and head dimension 128; one panel of a mask × head-dimension comparison. | Curves in §4.1; no matching per-point table identified. Table 2 reports a separate non-causal, fixed-setting ablation. |
| 4 | [Tan & Le, EfficientNet (ICML 2019; arXiv v5)](https://arxiv.org/html/1905.11946v5#S0.F1) | Fig. 1, plot | Parameters versus single-crop, single-model ImageNet top-1 accuracy; model-family curves and selected headline comparisons. | [Table 2](https://arxiv.org/html/1905.11946v5#S4.T2) plus the figure inset identify usable points; GPipe is marked “not plotted.” **Table-matched subset implemented.** |
| 5 | [Tan & Le, EfficientNet](https://arxiv.org/html/1905.11946v5#S5.F5) | Fig. 5, plot | FLOPs versus ImageNet top-1 accuracy, the compute-cost counterpart to Fig. 1. | Inset and Table 2 provide subsets; their NASNet-A top-1 entries differ in v5 (80.7% inset, 82.7% table), so do not mix them silently. |
| 6 | [Howard et al., MobileNets (2017)](https://arxiv.org/html/1704.04861v1#S4.F4) | Fig. 4, single panel | ImageNet accuracy versus multiply-adds for the 4 × 4 width/resolution grid; the paper notes the near log-linear trend and departure at the smallest widths. | [Tables 6–7](https://arxiv.org/html/1704.04861v1#S4.T6) cover the full-width and 224-pixel slices (seven unique settings); [Table 9](https://arxiv.org/html/1704.04861v1#S4.T9) adds 0.50× at 160 pixels. No complete grid table identified. |
| 7 | [Howard et al., MobileNets](https://arxiv.org/html/1704.04861v1#S4.F5) | Fig. 5, single panel | ImageNet accuracy versus parameter count; color differentiates input resolutions that share the same x positions within a width setting. | Same [Tables 6–7](https://arxiv.org/html/1704.04861v1#S4.T6) cover the two slices; the rest of the plotted accuracy grid is not fully tabulated in §4.2. |
| 8 | [Sandler et al., MobileNetV2 (CVPR 2018; arXiv v4)](https://arxiv.org/html/1801.04381v4#S6.F5) | Fig. 5, performance curves | ImageNet model-efficiency curves for MobileNetV2, MobileNetV1, ShuffleNet, and NAS, comparing architecture families and scale settings. | [Table 4](https://arxiv.org/html/1801.04381v4#S6.T4) contains selected accuracy, parameter, and MAdd coordinates; Pixel 1 CPU time is reported for only some entries and is not a substitute for compute. |
| 9 | [Kwon et al., PagedAttention / vLLM (SOSP 2023)](https://arxiv.org/html/2309.06180v1#S5.F12) | Fig. 12, top row (ShareGPT) | Multi-system normalized latency versus offered request rate across OPT model sizes. Curves turn steeply upward around saturation; latency is normalized per output token. | §6.2 reports comparative ratios; no matching point table identified. Table 1 describes model/server configuration. |
| 10 | [Kwon et al., PagedAttention / vLLM](https://arxiv.org/html/2309.06180v1#S7.F19) | Fig. 19(a) | Recovery overhead versus KV block size, contrasting recomputation with swapping; the neighboring panel evaluates serving performance. | §7.3 describes the trade-off and gives relative summaries; no matching per-block measurement table identified. |

### Inferences

- Fig. 12 is a strong future case for showing a serving saturation point. Fig. 1 is suitable now for testing whether the model-family trajectory and individual competitors remain legible without claiming that the sampled models establish a global Pareto frontier.
- When the entire figure is not tabulated, use a disclosed table-backed subset or visibly label a synthetic adaptation. Published summary speedups cannot reconstruct a full curve.

### Gaps

- No digitization or source-code data extraction was used. “No matching table identified” is scoped to the linked papers, not a claim that author data does not exist.

## What did the two Jiku cases test?

### Takeaway

Both versions of each case use identical inline paper values. The FlashAttention revision removes a small-text warning at 85 mm. EfficientNet was already lint-clean at 180 mm; its revision improves identification of the model series and comparators.

### Cited Findings

- **[`efficiency-flashattention-runtime`](../cases/efficiency-flashattention-runtime)** (85 mm): [Fig. 3 left](https://arxiv.org/html/2205.14135v2#S4.F3) adapted from [Table 11](https://arxiv.org/html/2205.14135v2#A5.T11). PyTorch, FlashAttention and Block-Sparse FlashAttention contribute 26 reported times over ten sampled lengths; the four unreported PyTorch values remain null and are filtered before plotting. The setup uses dropout and masking, and measures forward plus backward on A100, so it is a kernel-efficiency case rather than an end-to-end inference result. **Route:** hand-authored Vega-Lite line with a fold transform and log–log axes. The baseline uses a side legend, default log ticks, and color-only lines. One revision pass moves the legend above the chart, compacts the dimensions and ticks, and adds point markers and redundant line dashes. Both versions retain the same scales, methods and null handling.
- **[`efficiency-efficientnet-size`](../cases/efficiency-efficientnet-size)** (180 mm): [Fig. 1](https://arxiv.org/html/1905.11946v5#S0.F1) adapted from [Table 2](https://arxiv.org/html/1905.11946v5#S4.T2) in the same revision. Uses B0–B7 and the four comparator models identified as plotted in the figure inset; excludes GPipe and additional plot-only context. **Route:** hand-authored layered Vega-Lite scatter with a line through the EfficientNet series only. The baseline has color-coded points and a side legend. One revision pass uses a top legend, circle/diamond shapes, a stronger scaling line, sparser axes, and direct labels for the two EfficientNet endpoints and the four comparators. The line represents model scaling, not a fitted or computed frontier.
- **Rendered lint:** ran `bun run packages/cli/src/index.ts lint <spec> --rendered --theme paper-clean --width-mm <85|180> --json` on each baseline and revision (Jiku 0.3.0). All four returned zero errors. The FlashAttention baseline returned one `rendered-text-too-small` warning (5.42 pt at 85 mm); its revision returned zero warnings. Both EfficientNet specs returned zero warnings.

### Inferences

- The 85 mm result illustrates the cost of a side legend: it increases the total width that must be scaled down. At 180 mm, coverage by lint and the ability to identify plotted models are separate checks.

### Gaps

- The cases are table-backed adaptations, not pixel-for-pixel reconstructions; original artwork and external datasets are not part of either spec. Preview export and measurement are left to the parent run.

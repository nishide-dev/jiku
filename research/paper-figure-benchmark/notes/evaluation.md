# Jiku paper-figure benchmark: evaluation comparisons and ablations

## Which numbered paper figures belong in this benchmark?

### Takeaway

Use figures where the comparison is about an intervention, evaluation protocol, or model behavior. The two selected cases exercise different publishing constraints: a compact categorical ablation with tabulated values and a two-panel diagnostic with synthetic traces.

### Cited Findings

Checked the linked primary-paper PDFs for figure numbers, captions, plot labels, and relevant tables. “Exact” below means recoverable at the paper's printed precision; “not found” refers to the checked paper, not to every possible artifact release.

| # | Paper and checked source | Figure / panel | Plot and evaluation design | Exact-data availability |
|---|---|---|---|---|
| 1 | [He et al., Deep Residual Learning for Image Recognition](https://arxiv.org/pdf/1512.03385#page=5) | Fig. 4, left and right | ImageNet error vs. training iteration: plain nets at left and residual nets at right, each comparing 18 and 34 layers; stroke weight distinguishes training from center-crop validation. The intervention is adding shortcuts at matched depth. | Full traces not found. Table 2 gives 10-crop validation errors, not the plotted center-crop series or their endpoints. |
| 2 | [Huang et al., Densely Connected Convolutional Networks](https://arxiv.org/pdf/1608.06993#page=8) | Fig. 5, all three blocks | Three heatmaps diagnose feature reuse; source layer by target layer, with normalized average absolute connection weights and outlined transition/classification columns. | Exact cell values not tabulated in the paper. The color scale and architecture identify the encoding, not the underlying weights. |
| 3 | [Caron et al., Emerging Properties in Self-Supervised Vision Transformers](https://arxiv.org/pdf/2104.14294v2#page=9) | Fig. 7, left and right | Epoch traces for sharpening only, centering only, and both; teacher target entropy at left and teacher–student KL divergence at right distinguish collapse modes. | Exact traces not found. Section 5.3 explains the qualitative limits but does not give per-epoch records. **Synthetic case selected.** |
| 4 | [He et al., Masked Autoencoders Are Scalable Vision Learners](https://arxiv.org/pdf/2111.06377v3#page=4) | Fig. 5, top and bottom | Marker-and-line sweeps of the masking ratio for a fixed ViT-L/16, comparing fine-tuning and linear probing via separate ImageNet-1K accuracy panels. | Point values are printed in both panels. Table 1 confirms the default 75% setting (84.9 fine-tuning, 73.5 linear probing) but is not the complete sweep. |
| 5 | [Chen et al., A Simple Framework for Contrastive Learning of Visual Representations](https://arxiv.org/pdf/2002.05709#page=4) | Fig. 5, full matrix | Annotated heatmap of ImageNet top-1 linear evaluation under ordered augmentation pairs; the diagonal represents single transforms, and the final column is the reported row average. | All 56 displayed values are printed in the cells, including the seven row averages. Preserve the ordered, potentially asymmetric pairs and the published averages. |
| 6 | [Grill et al., Bootstrap Your Own Latent](https://arxiv.org/pdf/2006.07733v3#page=8) | Fig. 3(b) only | Categorical line comparison of BYOL and the authors' SimCLR reproduction under five augmentation settings; vertical position shows ImageNet linear top-1 change relative to each method's baseline at 300 epochs. | Central deltas recoverable from [Table 17](https://arxiv.org/pdf/2006.07733v3#page=26) at printed precision. **Table-backed case selected.** |
| 7 | [Zhang et al., mixup: Beyond Empirical Risk Minimization](https://arxiv.org/pdf/1710.09412#page=5) | Fig. 3(b) only | Epoch traces compare ERM and mixup, with training and test curves in the same panel. | Exact epoch traces were not verified; Fig. 3(a) tabulates end results, not the traces. |
| 8 | [Radford et al., Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/pdf/2103.00020#page=8) | Fig. 5, full chart | Ranked diverging horizontal bars show zero-shot CLIP's score minus a supervised linear probe on ResNet-50 across 27 datasets. The zero line makes wins and losses directly comparable. | All 27 signed differences are printed; use those rather than recomputing from separately rounded scores in [Tables 10](https://arxiv.org/pdf/2103.00020#page=40) and [11](https://arxiv.org/pdf/2103.00020#page=43). |
| 9 | [Lin et al., Focal Loss for Dense Object Detection](https://arxiv.org/pdf/1708.02002#page=7) | Fig. 4, foreground and background | Paired cumulative loss curves compare focal-loss γ values on positive and negative examples for a converged detector; the two panels expose how loss concentrates among hard examples. | Exact cumulative series not found. The paper describes the calculation and selected approximate summaries; the AP ablations are different measurements. |
| 10 | [Narayan et al., Minions](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=4) | Fig. 3, both panels | Accuracy versus context chunks and subtask count; the two quantitative axes have deliberately different domains. | [Tables 5–6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=22) tabulate all nine points. Already reproduced in the [earlier dogfood](../../60-figure-dogfood/narayan-fig3/README.md). |

### Inferences

- Keep model-resource frontiers and scaling-law fits out of this set. For example, the [DenseNet parameter-efficiency panels](https://arxiv.org/pdf/1608.06993#page=7) and [MAE parameter sweep](https://arxiv.org/html/2111.06377v3#S4.F8) ask different questions from the selected feature-reuse and masking ablations.
- For a future all-exact expansion, SimCLR Fig. 5 and CLIP Fig. 5 add matrix and diverging-bar layouts without digitizing geometry. Mixup Fig. 3(a) is useful if a chart adaptation of a numeric panel is acceptable, but is not a plotted original.

### Gaps

- The caption/label/table check establishes availability in the linked manuscripts. It does not establish whether full-precision arrays or run logs exist in external artifacts.

## How were the two Jiku cases built and checked?

### Takeaway

The baseline and revision in each case use the same inline records and numeric domains. Jiku 0.3.0 reported no issues for either final revision at the specified placement width.

### Cited Findings

- **[BYOL augmentation ablation](../cases/evaluation-byol-augmentations/case.json), 85 mm, two manual layout passes.** Transcribed five pairs of Table 17 central top-1 scores, then subtracted 72.5 from BYOL and 67.9 from SimCLR within both specs. In plotted order the changes are BYOL `0, −2.2, −9.1, −11.4, −13.1` and SimCLR `0, −6.0, −22.2, −26.2, −27.6` percentage points. Section 5 quotes 59.4 and 40.3 for “Crop only,” matching the literal Table 17 row. The lines connect ordered settings and do not imply a continuous treatment scale. See [Fig. 3(b) and §5](https://arxiv.org/pdf/2006.07733v3#page=8) and [Table 17](https://arxiv.org/pdf/2006.07733v3#page=26).
- **[DINO collapse study](../cases/evaluation-dino-collapse/case.json), 180 mm, one manual pass.** Hand-authored 21 records (seven epochs × three settings) for the two diagnostics in [Fig. 7 and §5.3](https://arxiv.org/pdf/2104.14294v2#page=9). The illustrative values capture qualitatively different entropy limits while KL tends toward zero for either operation alone. Both specs visibly say “Synthetic data — not experimental results” in the subtitle. The curves are intentionally sparse and are neither digitized nor suitable for empirical comparison.

### Inferences

- **Workflow.** Hand-author the baseline from the checked source design and offline values; adjust only presentation in the revision. Run rendered lint using the same `paper-clean` theme and physical width for both versions. From the repository root:

  ```sh
  root=research/paper-figure-benchmark/cases
  for case in evaluation-byol-augmentations evaluation-dino-collapse; do
    case "$case" in
      evaluation-byol-augmentations) width=85 ;;
      evaluation-dino-collapse) width=180 ;;
    esac
    for version in baseline revised; do
      bun packages/cli/src/index.ts lint "$root/$case/$version.vl.json" \
        --rendered --theme paper-clean --width-mm "$width"
    done
  done
  ```

- **BYOL layout gap.** The baseline produced `rendered-axis-label-rotation` (90°) and `rendered-text-too-small` (4.19 pt). Pass 1 tightened the canvas, increased type, moved the legend above the plot, added dashes as a second series cue, and wrapped tick labels. Lint still flagged overlap between two wrapped categories. Pass 2 shortened their display labels (“No color”, “Crop + blur”, etc.) without changing the records or order. Final: zero warnings and errors.
- **DINO layout gap.** The baseline produced `rendered-text-too-small` (6.05 pt). One pass tightened the panels, aligned epoch ticks, added panel headings and dashes, and moved the shared key above the panels. The two y ranges remain independent and the synthetic subtitle remains above both panels. Final: zero warnings and errors.

### Gaps

- Rendered lint checks the internal scene at the target width; it does not replace a placed preview. In parent previews, check the BYOL baseline markers that coincide at zero, label wrapping, and dash legibility; for DINO, check the shared legend and near-zero trace separation. The BYOL replot uses the table's central values, without adding uncertainty marks to the source comparison. DINO's synthetic traces necessarily omit the original run-to-run and per-epoch detail.

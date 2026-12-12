# Statistical plots for the Jiku paper-figure benchmark

## Which numbered figures are suitable candidates?

### Takeaway

The shortlist covers reliability diagrams, metric sweeps, embeddings, activation and entropy distributions, and predictive uncertainty. Guo Fig. 1 (bottom right) and Gal & Ghahramani Fig. 2(c) are the two implemented cases: they test different layered marks at the same 85 mm placement.

### Cited Findings

Each link below was opened and its figure number and panel checked against the paper caption and surrounding text. Availability refers to the inputs for the named plot, not whether the paper is accessible. A related table is not a source for untabulated marks, and “not verified” does not mean that no public artifact exists.

| # | Checked primary source | Figure / panel | Plot and design | Availability |
|---|---|---|---|---|
| 1 | Guo et al. (ICML 2017), [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a/guo17a.pdf) | Fig. 1, bottom right (110-layer ResNet) | Confidence-bin accuracy bars, calibration-gap overlays and an identity diagonal; the matching confidence histogram is above. | The paper shows the panel but does not tabulate its bins. Implemented with synthetic bin summaries. |
| 2 | Guo et al. (ICML 2017), [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a/guo17a.pdf) | Fig. 2, all four panels | Error and ECE against depth, width, batch normalization and weight decay. One shared vertical scale; x-ranges and types vary, including categorical normalization and log-scale weight decay. | Exact sweep values not verified; use synthetic series for a layout-only case. |
| 3 | Guo et al. (ICML 2017), [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a/guo17a.pdf) | Fig. 4, all four panels | CIFAR-100 reliability diagrams for uncalibrated, temperature-scaled, histogram-binned and isotonic predictions; repeated keys and common 0–1 axes. | Table 1 supplies aggregate ECE for the methods, not the bin heights or gaps. A diagram pair would need synthetic bins. |
| 4 | van der Maaten & Hinton (JMLR 2008), [Visualizing Data using t-SNE](https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf) | Fig. 2, panels (a) t-SNE and (b) Sammon mapping | Two 2-D layouts of the same 6,000 MNIST digits; a dense class-coded map puts neighborhood structure ahead of axis values. | Exact plotted coordinates and sample IDs not verified. A substitute can use synthetic class-coded points; it should not be labeled an actual MNIST embedding. |
| 5 | van der Maaten & Hinton (JMLR 2008), [Visualizing Data using t-SNE](https://www.jmlr.org/papers/volume9/vandermaaten08a/vandermaaten08a.pdf) | Fig. 3, panels (a) Isomap and (b) LLE | Companion pair of 2-D MNIST embeddings; comparison relies on how the same classes spread, overlap and separate under different methods. | Plotted point coordinates not verified; a synthetic paired embedding can test layout, but not method fidelity. |
| 6 | Srivastava et al. (JMLR 2014), [Dropout: A Simple Way to Prevent Neural Networks from Overfitting](https://www.jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf) | Fig. 8, (a) without dropout and (b) dropout at \(p=0.5\) | Histograms of ReLU activations and per-unit mean activations; the zero peak and nonzero tail need to remain readable across conditions. | Caption reports approximate modes, not full bin counts. Use synthetic distributions. |
| 7 | Gal & Ghahramani (ICML 2016), [Dropout as a Bayesian Approximation](https://proceedings.mlr.press/v48/gal16.pdf) | Fig. 2(c), MC dropout with ReLU | Predictive mean and nested uncertainty bands out to ±2 SD, observed CO₂ trace, observation cutoff and a distant reference point. | Paper identifies the dataset and interval convention; exact fitted means and bounds not verified. Implemented as a synthetic one-band case. |
| 8 | Gal & Ghahramani (ICML 2016), [Dropout as a Bayesian Approximation](https://proceedings.mlr.press/v48/gal16.pdf) | Fig. 4, (a) softmax input and (b) softmax output | Scatter of 100 stochastic forward passes across rotated versions of a digit. Matching panel positions link the logit and probability views. | Per-pass plotted values not verified; a synthetic version should derive paired probabilities from each logit draw. |
| 9 | Lakshminarayanan et al. (NeurIPS 2017), [Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles](https://arxiv.org/pdf/1612.01474) | Fig. 1, rightmost panel (ensemble of five) | Toy regression with ground-truth curve, noisy observations, predictive mean and ±3 SD limits. | The toy setup is described, but the plotted draws and model predictions were not verified as a table. Use a synthetic analog. |
| 10 | Lakshminarayanan et al. (NeurIPS 2017), [Simple and Scalable Predictive Uncertainty Estimation using Deep Ensembles](https://arxiv.org/pdf/1612.01474) | Fig. 3(a), MNIST–NotMNIST, both rows | Predictive entropy histograms for known classes above and unknown classes below, comparing ensemble/sample sizes in aligned columns. | The paper shows distributions but exact per-example entropies and bin heights were not verified. Use synthetic histograms with shared bin edges. |

### Inferences

- Fig. 1 and Fig. 2(c) isolate two layout problems without requiring multi-panel assembly: reading small accuracy/gap differences against a diagonal, and distinguishing a mean, an interval and observations near an extrapolation boundary.
- The embedding and histogram candidates would add complementary tests: dense marks/keys in the former, shared bins and distribution normalization in the latter. They are not covered by the two implemented cases.

### Gaps

- Availability was checked at the paper level; this was not a search of every author archive for exact plot inputs. No paper values were digitized or imported into the cases.

## How were the cases built and checked?

### Takeaway

Each case uses the same inline synthetic data and statistical encodings in both variants, with “Synthetic data” visible in the figure subtitle. One manual layout pass per case cleared the rendered-lint warning at 85 mm.

### Cited Findings

- [Guo case metadata](../cases/statistical-guo-fig1/case.json) · [baseline](../cases/statistical-guo-fig1/baseline.vl.json) · [revised](../cases/statistical-guo-fig1/revised.vl.json). Start with eight invented confidence bins and layer accuracy from zero, the positive confidence-minus-accuracy gap and a dashed identity line. The layout pass keeps a square 0–100% plot, shrinks the canvas, reduces tick density, enlarges the text and strengthens contrast between accuracy and gap.
- [Gal case metadata](../cases/statistical-gal-fig2/case.json) · [baseline](../cases/statistical-gal-fig2/baseline.vl.json) · [revised](../cases/statistical-gal-fig2/revised.vl.json). Start with 11 invented time points, six invented observations and a widening symmetric mean ±2 SD interval. The layout pass reduces canvas and tick density, enlarges the text, and increases contrast between the mean and the band. The same rule at time 5 marks the end of the observed range.
- From the repo root, run [Jiku rendered lint](../../../README.md#check-figures-at-their-publication-size) on each of the four specs with the same theme and placement:

  ```sh
  bun run packages/cli/src/index.ts lint PATH_TO_SPEC --rendered --theme paper-clean --width-mm 85 --strict
  ```

- Local results: Guo baseline reported `rendered-text-too-small` (5.64 pt); Gal baseline reported the same rule (5.44 pt). Both revised specs reported `No lint issues found` under `--strict`. These are in-memory diagnostic runs; exported renders and benchmark measurements are for the parent workflow.

### Inferences

- The warnings identify a placement-scale problem: larger nominal canvases with default-sized text make labels smaller once the whole chart is placed at 85 mm. The revisions change the layout while leaving the plotted quantities intact.

### Gaps

- The Guo analog omits the paired histogram, LeNet panel and sample-weighted ECE; no bin counts were invented to imply an ECE. The Gal analog omits nested shading, the distant reference marker and model comparisons. The synthetic band is hand-authored, not a dropout estimate or a coverage claim.
- Rendered lint checks layout heuristics. It does not assess fidelity to the paper, whether the gap/band is perceptually clear in print, or whether the title’s statistical description matches the numbers.
